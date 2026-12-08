// Minimal, dependency-free photo metadata reader and stripper.
// Everything runs on the ArrayBuffer in the browser; nothing is uploaded.

const TYPE_SIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };

const TAGS = {
  0x010f: "Camera make", 0x0110: "Camera model", 0x0112: "Orientation", 0x0131: "Software",
  0x0132: "Modified", 0x013b: "Artist", 0x8298: "Copyright", 0x010e: "Description",
  0x9003: "Taken", 0x9004: "Digitized", 0x9010: "Time zone",
  0x829a: "Exposure", 0x829d: "F-number", 0x8827: "ISO", 0x920a: "Focal length",
  0xa002: "Width", 0xa003: "Height", 0xa430: "Owner name", 0xa431: "Camera serial number",
  0xa433: "Lens make", 0xa434: "Lens model", 0xa435: "Lens serial number", 0x9209: "Flash",
};
const GPS_TAGS = { 1: "LatRef", 2: "Lat", 3: "LonRef", 4: "Lon", 5: "AltRef", 6: "Alt", 0x1d: "GPSDate" };

// Tags that reveal who or where you are get flagged in the UI.
export const SENSITIVE = new Set(["Camera serial number", "Lens serial number", "Owner name", "Artist", "Copyright", "Taken", "Digitized", "Time zone", "Camera make", "Camera model", "Software"]);

function readValue(view, type, count, off, le) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const p = off + i * TYPE_SIZE[type];
    if (type === 1 || type === 7) out.push(view.getUint8(p));
    else if (type === 3) out.push(view.getUint16(p, le));
    else if (type === 4) out.push(view.getUint32(p, le));
    else if (type === 9) out.push(view.getInt32(p, le));
    else if (type === 5) out.push(view.getUint32(p, le) / (view.getUint32(p + 4, le) || 1));
    else if (type === 10) out.push(view.getInt32(p, le) / (view.getInt32(p + 4, le) || 1));
  }
  return out;
}

function readIfd(view, tiff, ifdOff, le, names) {
  const res = {};
  if (tiff + ifdOff + 2 > view.byteLength) return res;
  const n = view.getUint16(tiff + ifdOff, le);
  for (let i = 0; i < n; i++) {
    const e = tiff + ifdOff + 2 + i * 12;
    if (e + 12 > view.byteLength) break;
    const tag = view.getUint16(e, le), type = view.getUint16(e + 2, le), count = view.getUint32(e + 4, le);
    if (!TYPE_SIZE[type]) continue;
    const size = TYPE_SIZE[type] * count;
    const valOff = size <= 4 ? e + 8 : tiff + view.getUint32(e + 8, le);
    if (valOff + size > view.byteLength) continue;
    let v;
    if (type === 2) {
      v = ""; for (let k = 0; k < count; k++) { const c = view.getUint8(valOff + k); if (!c) break; v += String.fromCharCode(c); }
      v = v.trim();
    } else if (count > 64) continue; // skip big binary blobs (maker notes etc.)
    else v = readValue(view, type, count, valOff, le);
    res[tag] = { v, name: names[tag] };
  }
  return res;
}

function parseTiff(view, tiff) {
  const le = view.getUint16(tiff) === 0x4949;
  const ifd0Off = view.getUint32(tiff + 4, le);
  const ifd0 = readIfd(view, tiff, ifd0Off, le, TAGS);
  const exif = ifd0[0x8769] ? readIfd(view, tiff, ifd0[0x8769].v[0], le, TAGS) : {};
  const gpsRaw = ifd0[0x8825] ? readIfd(view, tiff, ifd0[0x8825].v[0], le, GPS_TAGS) : {};

  const fields = [];
  let orientation = 1;
  for (const [tag, { v, name }] of [...Object.entries(ifd0), ...Object.entries(exif)]) {
    if (!name) continue;
    if (Number(tag) === 0x0112) { orientation = v[0]; continue; }
    fields.push([name, fmt(name, v)]);
  }

  let gps = null;
  const g = {}; for (const { v, name } of Object.values(gpsRaw)) if (name) g[name] = v;
  if (g.Lat && g.Lon && g.Lat.length === 3 && g.Lon.length === 3) {
    let lat = g.Lat[0] + g.Lat[1] / 60 + g.Lat[2] / 3600;
    let lon = g.Lon[0] + g.Lon[1] / 60 + g.Lon[2] / 3600;
    if (g.LatRef === "S") lat = -lat;
    if (g.LonRef === "W") lon = -lon;
    if (isFinite(lat) && isFinite(lon) && !(lat === 0 && lon === 0)) {
      gps = { lat, lon, alt: g.Alt ? Math.round(g.Alt[0] * (g.AltRef && g.AltRef[0] === 1 ? -1 : 1)) : null };
    }
  }
  return { fields, gps, orientation };
}

function fmt(name, v) {
  if (typeof v === "string") return v;
  const x = v[0];
  if (name === "Exposure") return x >= 1 ? `${x}s` : `1/${Math.round(1 / x)}s`;
  if (name === "F-number") return `f/${x.toFixed(1)}`;
  if (name === "Focal length") return `${Math.round(x)} mm`;
  if (name === "Flash") return x & 1 ? "Fired" : "Did not fire";
  if (typeof x === "number" && !Number.isInteger(x)) return x.toFixed(2);
  return v.length > 8 ? `${v.length} bytes` : v.join(", ");
}

const ascii = (u8, start, len) => String.fromCharCode(...u8.subarray(start, start + len));

// ---------- JPEG ----------
function jpegSegments(u8) {
  const segs = []; let p = 2;
  while (p + 4 <= u8.length && u8[p] === 0xff) {
    const marker = u8[p + 1];
    if (marker === 0xda || marker === 0xd9) { segs.push({ marker, start: p, end: u8.length, rest: true }); break; }
    if (marker === 0xff) { p++; continue; }
    const len = (u8[p + 2] << 8) | u8[p + 3];
    segs.push({ marker, start: p, end: p + 2 + len });
    p += 2 + len;
  }
  return segs;
}

function readJpeg(buf) {
  const u8 = new Uint8Array(buf), view = new DataView(buf);
  const out = { fields: [], gps: null, orientation: 1, extras: [] };
  for (const s of jpegSegments(u8)) {
    if (s.rest) break;
    const body = s.start + 4;
    if (s.marker === 0xe1 && ascii(u8, body, 4) === "Exif") Object.assign(out, parseTiff(view, body + 6), { extras: out.extras });
    else if (s.marker === 0xe1 && ascii(u8, body, 28).startsWith("http://ns.adobe.com/xap")) out.extras.push("XMP (editing history, sometimes location and author)");
    else if (s.marker === 0xed) out.extras.push("IPTC / Photoshop (captions, author, keywords)");
    else if (s.marker === 0xfe) out.extras.push("Comment: " + ascii(u8, body, Math.min(80, s.end - body)).replace(/[^\x20-\x7e]/g, ""));
  }
  return out;
}

// Lossless: copy the JPEG minus APP1 (EXIF/XMP), APP3-APP13, APP15 and comments.
// Keeps APP0 (JFIF), APP2 (colour profile) and APP14 (Adobe colour info) so colours don't shift.
function stripJpeg(buf) {
  const u8 = new Uint8Array(buf);
  const keep = [u8.subarray(0, 2)];
  for (const s of jpegSegments(u8)) {
    const m = s.marker;
    const drop = m === 0xfe || (m >= 0xe1 && m <= 0xef && m !== 0xe2 && m !== 0xee);
    if (!drop) keep.push(u8.subarray(s.start, s.end));
  }
  return new Blob(keep, { type: "image/jpeg" });
}

// ---------- PNG ----------
const PNG_META = new Set(["tEXt", "zTXt", "iTXt", "eXIf", "tIME"]);
function pngChunks(u8) {
  const view = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const chunks = []; let p = 8;
  while (p + 12 <= u8.length) {
    const len = view.getUint32(p), type = ascii(u8, p + 4, 4);
    chunks.push({ type, start: p, end: p + 12 + len, data: p + 8, len });
    p += 12 + len;
    if (type === "IEND") break;
  }
  return chunks;
}
function readPng(buf) {
  const u8 = new Uint8Array(buf);
  const out = { fields: [], gps: null, orientation: 1, extras: [] };
  for (const c of pngChunks(u8)) {
    if (c.type === "eXIf") Object.assign(out, parseTiff(new DataView(buf), c.data), { extras: out.extras });
    else if (c.type === "tEXt" || c.type === "iTXt") {
      const txt = ascii(u8, c.data, Math.min(c.len, 120)).replace(/\0+/g, ": ").replace(/[^\x20-\x7e]/g, "");
      out.extras.push("Text: " + txt);
    } else if (c.type === "zTXt") out.extras.push("Compressed text: " + ascii(u8, c.data, Math.min(c.len, 40)).split("\0")[0]);
    else if (c.type === "tIME") out.extras.push("Last-modified timestamp");
  }
  return out;
}
function stripPng(buf) {
  const u8 = new Uint8Array(buf);
  const keep = [u8.subarray(0, 8)];
  for (const c of pngChunks(u8)) if (!PNG_META.has(c.type)) keep.push(u8.subarray(c.start, c.end));
  return new Blob(keep, { type: "image/png" });
}

// ---------- public API ----------
export function detect(buf) {
  const u8 = new Uint8Array(buf.slice(0, 12));
  if (u8[0] === 0xff && u8[1] === 0xd8) return "jpeg";
  if (u8[0] === 0x89 && ascii(u8, 1, 3) === "PNG") return "png";
  if (ascii(u8, 0, 4) === "RIFF" && ascii(u8, 8, 4) === "WEBP") return "webp";
  if (ascii(u8, 4, 4) === "ftyp") return "heic";
  return "other";
}

export function readMetadata(buf) {
  const kind = detect(buf);
  try {
    if (kind === "jpeg") return { kind, ...readJpeg(buf) };
    if (kind === "png") return { kind, ...readPng(buf) };
  } catch { /* malformed file: fall through */ }
  return { kind, fields: [], gps: null, orientation: 1, extras: [] };
}

// Returns { blob, method }. JPEG/PNG are stripped losslessly; anything else
// (or a JPEG that relies on its orientation tag) is redrawn on a canvas,
// which writes a brand-new file with no metadata.
export async function stripMetadata(buf, file, orientation) {
  const kind = detect(buf);
  if (kind === "jpeg" && orientation === 1) return { blob: stripJpeg(buf), method: "lossless" };
  if (kind === "png") return { blob: stripPng(buf), method: "lossless" };
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const cv = document.createElement("canvas");
  cv.width = bmp.width; cv.height = bmp.height;
  cv.getContext("2d").drawImage(bmp, 0, 0);
  const type = kind === "png" ? "image/png" : "image/jpeg";
  const blob = await new Promise((r) => cv.toBlob(r, type, 0.92));
  return { blob, method: "redrawn" };
}
