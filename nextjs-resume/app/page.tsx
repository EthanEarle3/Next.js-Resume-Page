export default function MyResume() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <header className="mb-8 border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Ethan Earle's Resume
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            (727) 641-3635 • earle121@usf.edu • St. Petersburg, FL 33704
          </p>
        </header>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold uppercase tracking-wide text-slate-700">
            Qualification Summary
          </h2>
          <p className="leading-7 text-slate-700">
            3+ years of experience in customer service while balancing collegiate
            coursework. Proficient in Excel, Tableau, Power BI, HTML,
            JavaScript, SQL, and other business-focused software tools.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold uppercase tracking-wide text-slate-700">
            Education
          </h2>
          <div className="space-y-1 text-slate-700">
            <p className="font-semibold">University of South Florida</p>
            <p>Anticipated: July 2027</p>
            <p>Bachelor of Science in Business Analytics and Information Systems</p>
            <p>University of South Florida – St. Petersburg, FL</p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-xl font-semibold uppercase tracking-wide text-slate-700">
            Workplace Experience
          </h2>
          <div className="space-y-3 rounded-xl bg-slate-50 p-5">
            <div>
              <p className="font-semibold text-slate-900">Restaurant Server</p>
              <p className="text-slate-600">December 2022 – Present</p>
              <p className="text-slate-600">4th Street Shrimp Store – St. Petersburg, FL</p>
            </div>
            <ul className="ml-5 list-disc space-y-2 text-slate-700">
              <li>
                Prepared the restaurant ahead of service to ensure fast, efficient,
                and customer-focused operations.
              </li>
              <li>
                Built strong customer loyalty by collaborating closely with team
                members and resolving issues quickly.
              </li>
              <li>
                Responded to customer concerns and worked with management to reduce
                waste and improve satisfaction.
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-xl font-semibold uppercase tracking-wide text-slate-700">
            Experience and Involvement
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 p-5">
              <p className="font-semibold text-slate-900">
                Bellini Certification of Soft Skills
              </p>
              <p className="text-slate-600">December 2025</p>
              <ul className="ml-5 mt-2 list-disc space-y-2 text-slate-700">
                <li>Explored involvement opportunities through career and networking events.</li>
                <li>Completed activities focused on leadership and professionalism.</li>
                <li>Developed communication and collaboration skills through peer discussions.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 p-5">
              <p className="font-semibold text-slate-900">
                Microsoft PL-300 Power BI Data Analytics Certification
              </p>
              <p className="text-slate-600">Anticipated: December 2026</p>
              <ul className="ml-5 mt-2 list-disc space-y-2 text-slate-700">
                <li>Built interactive dashboards and data projects in Power BI.</li>
                <li>Integrated datasets to create dynamic, user-friendly visualizations.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 p-5">
              <p className="font-semibold text-slate-900">
                DataCamp Associate Data Analytics in SQL Certification
              </p>
              <p className="text-slate-600">Anticipated: December 2026</p>
              <ul className="ml-5 mt-2 list-disc space-y-2 text-slate-700">
                <li>Created SQL projects tailored to business problem-solving.</li>
                <li>Developed proficiency with core SQL tasks and data analysis workflows.</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold uppercase tracking-wide text-slate-700">
            Projects
          </h2>
          <a
            href="https://github.com/EthanEarle3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            View GitHub Profile
          </a>
        </section>
      </div>
    </main>
  );
}
