export default function HowWeDecidePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">

        <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
          CloudWise
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          How We Decide
        </h1>

        <p className="mt-4 max-w-3xl leading-7 text-slate-400">
          CloudWise analyses your application requirements and recommends
          a suitable cloud service model and deployment model using
          predefined decision rules.
        </p>

        {/* SERVICE MODEL */}

        <section className="mt-10">
          <h2 className="text-2xl font-bold">1. Service Model Selection</h2>

          <p className="mt-3 text-slate-400">
            CloudWise evaluates the application&apos;s need for operating
            system control and availability of ready-made software.
          </p>

          <div className="mt-5 space-y-4">

            <RuleCard
              title="IaaS - Infrastructure as a Service"
              condition="OS-level control is required."
              reason="IaaS provides control over virtual machines, operating systems and infrastructure configuration."
              color="blue"
            />

            <RuleCard
              title="SaaS - Software as a Service"
              condition="OS-level control is not required, and a suitable off-the-shelf software solution is available."
              reason="SaaS provides ready-to-use software without requiring the application owner to manage the underlying infrastructure."
              color="purple"
            />

            <RuleCard
              title="PaaS - Platform as a Service"
              condition="OS-level control is not required and no suitable off-the-shelf SaaS solution is selected."
              reason="PaaS provides a managed application platform while reducing infrastructure management responsibilities."
              color="green"
            />

          </div>

          <div className="mt-5 rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h3 className="font-semibold text-amber-400">
              Decision Priority
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              IaaS has the highest priority when OS control is required.
              Otherwise, CloudWise checks whether SaaS is suitable.
              If neither condition applies, PaaS is recommended.
            </p>
          </div>
        </section>

        {/* DEPLOYMENT MODEL */}

        <section className="mt-12">
          <h2 className="text-2xl font-bold">2. Deployment Model Selection</h2>

          <p className="mt-3 text-slate-400">
            CloudWise evaluates data residency requirements and whether
            a hybrid deployment is needed.
          </p>

          <div className="mt-5 space-y-4">

            <RuleCard
              title="Hybrid Cloud"
              condition="Data must remain on campus and hybrid deployment is requested."
              reason="Sensitive data can remain on campus while other application components use public cloud resources."
              color="purple"
            />

            <RuleCard
              title="Private Cloud"
              condition="Data must remain on campus and hybrid deployment is not requested."
              reason="A private cloud provides a dedicated environment for workloads with campus data-residency requirements."
              color="blue"
            />

            <RuleCard
              title="Public Cloud"
              condition="There is no campus data-residency restriction."
              reason="Public cloud resources provide scalable infrastructure without requiring the organisation to maintain its own cloud environment."
              color="green"
            />

          </div>
        </section>

        {/* WORKFLOW */}

        <section className="mt-12 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">3. Recommendation Workflow</h2>

          <div className="mt-6 space-y-3 text-center">

            <FlowStep text="Application Workload Input" />

            <FlowArrow />

            <FlowStep text="Check OS-Level Control" />

            <FlowArrow />

            <FlowStep text="Select IaaS, SaaS or PaaS" />

            <FlowArrow />

            <FlowStep text="Check Campus Data Restriction" />

            <FlowArrow />

            <FlowStep text="Select Public, Private or Hybrid Cloud" />

            <FlowArrow />

            <div className="rounded-xl border border-green-700 bg-green-950 p-4 font-semibold text-green-300">
              Final CloudWise Recommendation
            </div>

          </div>
        </section>

        {/* NOTE */}

        <section className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="font-semibold text-blue-400">
            Important Implementation Note
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            The current dashboard collects OS-level control and campus
            data restriction directly. The recommendation engine also
            supports off-the-shelf SaaS suitability and hybrid deployment
            inputs through its workload data. These two advanced inputs
            are not currently exposed as dashboard controls.
          </p>
        </section>

      </div>
    </main>
  );
}

function RuleCard({ title, condition, reason, color }) {
  const styles = {
    blue: "border-blue-700 text-blue-400",
    purple: "border-purple-700 text-purple-400",
    green: "border-green-700 text-green-400",
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <h3 className={`text-xl font-semibold ${styles[color]}`}>
        {title}
      </h3>

      <p className="mt-4 text-sm text-slate-400">
        <strong className="text-slate-200">Condition:</strong> {condition}
      </p>

      <p className="mt-2 text-sm leading-6 text-slate-400">
        <strong className="text-slate-200">Reason:</strong> {reason}
      </p>
    </div>
  );
}

function FlowStep({ text }) {
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800 p-4 font-medium">
      {text}
    </div>
  );
}

function FlowArrow() {
  return <div className="text-xl text-blue-400">↓</div>;
}