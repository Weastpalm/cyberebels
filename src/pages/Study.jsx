import Seo from "../components/Seo.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { STUDY_APPS } from "../data/study.js";

function StudyCard({ app }) {
  return (
    <article className="panel flex flex-col overflow-hidden">
      <img src={app.image} alt={`Preview of the ${app.name} study guide`} width="960" height="504" loading="lazy" className="aspect-[40/21] w-full border-b border-line object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs text-brand">{app.exam}</p>
        <h2 className="mt-2 font-mono text-xl font-bold text-ink">{app.name}</h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{app.blurb}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={app.site} target="_blank" rel="noopener noreferrer" className="btn-primary" aria-label={`Open the ${app.name} website`}>
            Open website ↗
          </a>
          <a href={app.apk} download className="btn-ghost" aria-label={`Download the ${app.name} Android app, ${app.size}`}>
            Android app ({app.size}) ↓
          </a>
        </div>
        <p className="mt-3 font-mono text-[11px] text-faint">App version {app.version}</p>
      </div>
    </article>
  );
}

export default function Study() {
  return (
    <div>
      <Seo
        path="/study"
        title="Free Exam Study Guides and Android Apps"
        description="Free study guides for the Security+, CySA+, CISSP, NY State Trooper, NREMT EMT and Paramedic, FNP-BC, MB(ASCP) and MLT(ASCP) exams. Use them in your browser or on Android. No sign-up or ads."
        keywords="free Security+ study guide, SY0-801 practice questions, free CySA+ study guide, CS0-004 practice questions, free CISSP study guide, New York State Trooper exam study guide, NREMT study app, NREMT paramedic practice questions, FNP-BC practice exam, MB ASCP study guide, MLT ASCP study guide"
      />
      <PageHeader
        eyebrow="// study"
        title="Study for the"
        accent="exam."
        intro="Free study guides with lessons, practice questions and practice exams. Use them in your browser or install the Android app. No sign-up, no ads, no tracking."
      />

      <div className="mx-auto max-w-[1440px] px-4 pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          {STUDY_APPS.map((app) => <StudyCard key={app.site} app={app} />)}
        </div>

        <section className="panel mt-8 p-6">
          <h2 className="font-mono text-lg font-bold text-ink">Installing an Android app</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
            <li>On your phone (Android 8 or newer), tap the Android app button and open the downloaded file.</li>
            <li>Android asks you to allow installs from your browser, because the app isn't from the Play Store. Allow it, then tap Install.</li>
            <li>Afterwards, turn that permission back off in your phone's settings.</li>
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            These are early test versions. The final apps will install separately, so save a backup from the Progress page before you switch.
          </p>
        </section>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-faint">
          Study aids only. They are not affiliated with or endorsed by CompTIA, ISC2, the New York State Police, the National Registry of EMTs, ANCC or ASCP, and contain no real exam questions. The medical guides are not medical advice.
        </p>
      </div>
    </div>
  );
}
