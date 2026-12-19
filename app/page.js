"use client";

import { useState } from "react";
import { TRAFFIC_TEMPLATES } from "../lib/templates.js";
import ElasticityChart from "../components/ElasticityChart.js";

export default function Home() {
  const [users, setUsers] = useState(100);
  const [storageGB, setStorageGB] = useState(50);
  const [dataOutGB, setDataOutGB] = useState(20);
  const [needsOSControl, setNeedsOSControl] = useState(false);
  const [dataMustStayOnCampus, setDataMustStayOnCampus] = useState(false);
  const [canUseOffTheShelfSaaS, setCanUseOffTheShelfSaaS] = useState(false);
  const [needsHybridDeployment, setNeedsHybridDeployment] = useState(false);
  const [traffic, setTraffic] = useState(
    TRAFFIC_TEMPLATES.COLLEGE_ERP.traffic
  );

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [scenarioName, setScenarioName] = useState("My CloudWise Scenario");
  const [savedUrl, setSavedUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  function updateTraffic(index, value) {
    const updated = [...traffic];
    updated[index] = Number(value);
    setTraffic(updated);
  }

  function loadTemplate(template) {
    setTraffic([...TRAFFIC_TEMPLATES[template].traffic]);
    setResult(null);
  }

  async function generateEstimate() {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const workload = {
        users: Number(users),
        storageGB: Number(storageGB),
        dataOutGB: Number(dataOutGB),
        needsOSControl,
        dataMustStayOnCampus,
        canUseOffTheShelfSaaS,
        needsHybridDeployment,
        traffic: traffic.map(Number),
      };

      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(workload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate estimate.");
      }

      setResult({ workload, ...data.result });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function saveScenario() {
    if (!result) return;

    setSaving(true);
    setSaveError("");
    setSavedUrl("");

    try {
      const response = await fetch("/api/scenarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: scenarioName,
          workload: result.workload,
          results: {
            serviceModel: result.recommendation.serviceModel,
            serviceReason: result.recommendation.serviceReason,
            deploymentModel: result.recommendation.deploymentModel,
            deploymentReason: result.recommendation.deploymentReason,
            costs: result.costs,
            scaling: result.scaling,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to save scenario.");
      }

      const url = `${window.location.origin}/scenario/${data.scenario.id}`;
      setSavedUrl(url);
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="relative mb-12 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/70 px-7 py-10 shadow-2xl shadow-blue-950/20 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"></div>
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl"></div>

          <div className="relative">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
              <span className="h-2 w-2 rounded-full bg-blue-400"></span>
              Intelligent Cloud Advisory
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Make Smarter
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Cloud Decisions.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Analyse your application workload, compare infrastructure costs,
              and discover the right cloud service and deployment model.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2">
                Cloud Recommendations
              </span>
              <span className="rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2">
                Cost Optimisation
              </span>
              <span className="rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2">
                Elastic Scaling
              </span>
            </div>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
          <h2 className="text-2xl font-semibold">Workload Configuration</h2>
          <p className="mt-2 text-sm text-slate-400">
            Enter the details of your application.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <InputField
              label="Number of Users"
              value={users}
              onChange={setUsers}
            />
            <InputField
              label="Storage Required (GB)"
              value={storageGB}
              onChange={setStorageGB}
            />
            <InputField
              label="Monthly Data Out (GB)"
              value={dataOutGB}
              onChange={setDataOutGB}
            />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700/70 bg-slate-800/70 p-4 transition-all duration-200 hover:border-blue-500/50 hover:bg-slate-800 hover:shadow-lg hover:shadow-blue-950/20">
              <input
                type="checkbox"
                checked={needsOSControl}
                onChange={(e) => setNeedsOSControl(e.target.checked)}
                className="h-4 w-4 accent-blue-500"
              />
              <span>
                <span className="block font-medium">OS-level control</span>
                <span className="text-sm text-slate-400">
                  My application needs operating system access.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700/70 bg-slate-800/70 p-4 transition-all duration-200 hover:border-blue-500/50 hover:bg-slate-800 hover:shadow-lg hover:shadow-blue-950/20">
              <input
                type="checkbox"
                checked={dataMustStayOnCampus}
                onChange={(e) =>
                  setDataMustStayOnCampus(e.target.checked)
                }
                className="h-4 w-4 accent-blue-500"
              />
              <span>
                <span className="block font-medium">Campus data restriction</span>
                <span className="text-sm text-slate-400">
                  Data must remain on campus.
                </span>
              </span>
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700/70 bg-slate-800/70 p-4 transition-all duration-200 hover:border-blue-500/50 hover:bg-slate-800 hover:shadow-lg hover:shadow-blue-950/20">
              <input
                type="checkbox"
                checked={canUseOffTheShelfSaaS}
                onChange={(e) => setCanUseOffTheShelfSaaS(e.target.checked)}
                className="h-4 w-4 accent-blue-500"
              />
              <span>
                <span className="block font-medium">Ready-made SaaS available</span>
                <span className="text-sm text-slate-400">
                  A suitable ready-to-use software solution exists.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700/70 bg-slate-800/70 p-4 transition-all duration-200 hover:border-blue-500/50 hover:bg-slate-800 hover:shadow-lg hover:shadow-blue-950/20">
              <input
                type="checkbox"
                checked={needsHybridDeployment}
                onChange={(e) => setNeedsHybridDeployment(e.target.checked)}
                disabled={!dataMustStayOnCampus}
                className="h-4 w-4 accent-blue-500 disabled:opacity-40"
              />
              <span>
                <span className="block font-medium">Hybrid deployment</span>
                <span className="text-sm text-slate-400">
                  Keep sensitive data on campus while using public cloud resources.
                  {!dataMustStayOnCampus && " Enable campus data restriction first."}
                </span>
              </span>
            </label>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">24-Hour Traffic Pattern</h2>
              <p className="mt-2 text-sm text-slate-400">
                Enter expected requests per second for each hour.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => loadTemplate("COLLEGE_ERP")}
                className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 hover:border-blue-500 hover:bg-blue-600/20 hover:text-blue-300"
              >
                College ERP
              </button>
              <button
                onClick={() => loadTemplate("FOOD_DELIVERY")}
                className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 hover:border-blue-500 hover:bg-blue-600/20 hover:text-blue-300"
              >
                Food Delivery
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-6">
            {traffic.map((value, index) => (
              <label key={index} className="block">
                <span className="text-xs text-slate-400">
                  {String(index).padStart(2, "0")}:00
                </span>
                <input
                  type="number"
                  min="0"
                  value={value}
                  onChange={(e) => updateTraffic(index, e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-2.5 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                />
              </label>
            ))}
          </div>
        </section>

        <button
          onClick={generateEstimate}
          disabled={loading}
          className="mt-7 w-full rounded-xl border border-blue-400/30 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 px-6 py-4 text-lg font-bold text-white shadow-lg shadow-blue-900/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-900/40 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Analysing Workload..." : "Generate Cloud Estimate"}
        </button>

        {error && (
          <p className="mt-4 rounded-lg bg-red-950 p-4 text-red-300">
            {error}
          </p>
        )}

        {result && (
          <>
            <Results result={result} />

            <section className="mt-6 rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
              <h2 className="text-2xl font-semibold">Save Your Scenario</h2>
              <p className="mt-2 text-sm text-slate-400">
                Save this analysis and generate a shareable link.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={scenarioName}
                  onChange={(e) => setScenarioName(e.target.value)}
                  placeholder="Enter scenario name"
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
                />

                <button
                  onClick={saveScenario}
                  disabled={saving || !scenarioName.trim()}
                  className="rounded-lg bg-green-600 px-6 py-3 font-semibold hover:bg-green-500 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Scenario"}
                </button>
              </div>

              {saveError && (
                <p className="mt-4 text-sm text-red-400">{saveError}</p>
              )}

              {savedUrl && (
                <div className="mt-5 rounded-lg bg-slate-800 p-4">
                  <p className="font-semibold text-green-400">
                    Scenario saved successfully!
                  </p>
                  <p className="mt-2 break-all text-sm text-blue-300">
                    {savedUrl}
                  </p>
                  <button
                    onClick={() => navigator.clipboard.writeText(savedUrl)}
                    className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-500"
                  >
                    Copy Shareable Link
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}

function InputField({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="text-sm text-slate-300">{label}</span>
      <input
        type="number"
        min="0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
      />
    </label>
  );
}

function Results({ result }) {
  const { recommendation, costs, scaling } = result;

  const currency = (amount) =>
    `\u20B9${Number(amount).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const costOptions = [
    ...Object.entries(costs.iaas).map(([size, item]) => ({
      name: `IaaS ${size}`,
      item,
    })),
    ...Object.entries(costs.reservedIaas).map(([size, item]) => ({
      name: `Reserved IaaS ${size}`,
      item,
    })),
    { name: "PaaS", item: costs.paas },
    { name: "SaaS", item: costs.saas },
    { name: "On-Premise", item: costs.onPremise },
  ];

  const suitableOptions = costOptions.filter(
    ({ item }) => item.capacitySufficient !== false
  );

  const cheapest = suitableOptions.reduce(
    (best, current) =>
      current.item.monthlyCost < best.item.monthlyCost ? current : best,
    suitableOptions[0]
  );

  const maxCost = Math.max(
    ...costOptions.map(({ item }) => item.monthlyCost),
    1
  );

  const scalingOptions = [
    ...Object.entries(scaling.iaas).map(([name, item]) => ({
      name: `IaaS ${name}`,
      item,
    })),
    { name: "PaaS", item: scaling.paas },
  ];

  return (
    <section className="mt-12 space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
            Analysis complete
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Your CloudWise Results
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Your workload recommendations and infrastructure analysis.
          </p>
        </div>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300">
          ✓ Estimate generated
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <ResultCard
          title="Recommended Service Model"
          value={recommendation.serviceModel}
          reason={recommendation.serviceReason}
        />
        <ResultCard
          title="Recommended Deployment Model"
          value={recommendation.deploymentModel}
          reason={recommendation.deploymentReason}
        />
      </div>

      <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/50 via-slate-900 to-slate-900 p-6 shadow-xl shadow-emerald-950/10">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
          Lowest estimated monthly cost
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-white">
              {cheapest.name}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Lowest-cost option among the suitable models.
            </p>
          </div>
          <p className="text-3xl font-bold text-emerald-300">
            {currency(cheapest.item.monthlyCost)}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Infrastructure economics
            </p>
            <h3 className="mt-1 text-2xl font-semibold">
              Monthly Cost Comparison
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Estimated costs for a 30-day month.
            </p>
          </div>
          <span className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs font-medium text-blue-300">
            INR · Monthly
          </span>
        </div>

        <div className="mt-6 space-y-4">
          {costOptions.map(({ name, item }) => (
            <CostRow
              key={name}
              name={name}
              item={item}
              currency={currency}
              maxCost={maxCost}
              highlighted={name === cheapest.name}
            />
          ))}
        </div>

        <p className="mt-5 text-xs leading-5 text-slate-500">
          On-premise is excluded from the cheapest suitable option when its
          estimated server capacity cannot handle the workload peak.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
        <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
          Performance and optimisation
        </p>
        <h3 className="mt-1 text-2xl font-semibold">
          Elasticity Simulation
        </h3>
        <p className="mt-2 text-sm text-slate-400">
          Daily simulation based on the selected 24-hour traffic pattern.
          Scale-up delay: one hour.
        </p>

        <div className="mt-6 space-y-5">
          {scalingOptions.map(({ name, item }) => (
            <ElasticityChart
              key={name}
              title={`${name} - Hourly Instance Requirements`}
              data={item.hourlyResults}
              peakInstances={item.peakInstances}
            />
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {scalingOptions.map(({ name, item }) => (
            <div
              key={name}
              className="rounded-xl border border-slate-700 bg-slate-800/70 p-5 transition hover:border-blue-500/40"
            >
              <h4 className="text-lg font-semibold">{name}</h4>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400">Dynamic daily cost</p>
                  <p className="mt-1 text-lg font-bold text-white">
                    {currency(item.dynamicCost)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Money saved</p>
                  <p className="mt-1 text-lg font-bold text-emerald-400">
                    {currency(item.moneySaved)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">
                    Over-provisioning waste
                  </p>
                  <p className="mt-1 text-lg font-bold text-cyan-300">
                    {item.overProvisioningWaste.toFixed(2)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Peak instances</p>
                  <p className="mt-1 text-lg font-bold text-white">
                    {item.peakInstances}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-700 pt-4">
                <p className="text-xs text-slate-400">SLA breach hours</p>
                {item.slaBreachHours.length ? (
                  <p className="mt-2 text-sm font-medium text-amber-300">
                    {item.slaBreachHours
                      .map((hour) => `${String(hour).padStart(2, "0")}:00`)
                      .join(", ")}
                  </p>
                ) : (
                  <span className="mt-2 inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                    No SLA breaches
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function ResultCard({ title, value, reason }) {
  return (
    <div className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur">
      <p className="text-sm text-slate-400">{title}</p>
      <h3 className="mt-2 text-3xl font-bold text-blue-400">{value}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{reason}</p>
    </div>
  );
}

function CostRow({ name, item, currency }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-800 p-4">
      <div>
        <p className="font-medium">{name}</p>
        <p className="mt-1 text-xs text-slate-400">
          Compute: {currency(item.computeCost)} | Storage:{" "}
          {currency(item.storageCost)} | Transfer:{" "}
          {currency(item.transferCost)}
        </p>
      </div>
      <p className="text-lg font-bold text-green-400">
        {currency(item.monthlyCost)}
      </p>
    </div>
  );
}

