"use client";

import { useEffect, useState } from "react";

export default function ComparePage() {
  const [scenarios, setScenarios] = useState([]);
  const [firstId, setFirstId] = useState("");
  const [secondId, setSecondId] = useState("");
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadScenarios() {
      try {
        const response = await fetch("/api/scenarios");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load scenarios.");
        }

        setScenarios(data.scenarios || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadScenarios();
  }, []);

  function compareScenarios() {
    setError("");
    setComparison(null);

    if (!firstId || !secondId) {
      setError("Please select both scenarios.");
      return;
    }

    if (firstId === secondId) {
      setError("Please select two different scenarios.");
      return;
    }

    const first = scenarios.find((item) => item.id === firstId);
    const second = scenarios.find((item) => item.id === secondId);

    if (!first || !second) {
      setError("Selected scenario not found.");
      return;
    }

    setComparison([first, second]);
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 p-10 text-white">
        Loading scenarios...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
          CloudWise
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          Scenario Comparison
        </h1>

        <p className="mt-3 text-slate-400">
          Compare two saved workloads, cloud recommendations and costs.
        </p>

        <section className="mt-8 grid gap-5 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:grid-cols-2">
          <ScenarioSelect
            label="First Scenario"
            scenarios={scenarios}
            value={firstId}
            onChange={setFirstId}
          />

          <ScenarioSelect
            label="Second Scenario"
            scenarios={scenarios}
            value={secondId}
            onChange={setSecondId}
          />

          <button
            onClick={compareScenarios}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 sm:col-span-2"
          >
            Compare Scenarios
          </button>
        </section>

        {error && (
          <p className="mt-5 rounded-lg bg-red-950 p-4 text-red-300">
            {error}
          </p>
        )}

        {scenarios.length < 2 && (
          <p className="mt-5 rounded-lg bg-amber-950 p-4 text-amber-200">
            Save at least two different scenarios before comparing them.
          </p>
        )}

        {comparison && (
          <ComparisonResults comparison={comparison} />
        )}
      </div>
    </main>
  );
}

function ScenarioSelect({ label, scenarios, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-slate-300">{label}</span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
      >
        <option value="">Select a scenario</option>

        {scenarios.map((scenario) => (
          <option key={scenario.id} value={scenario.id}>
            {scenario.name} | {new Date(scenario.created_at).toLocaleDateString("en-IN")} | {scenario.id.slice(0, 8)}
          </option>
        ))}
      </select>
    </label>
  );
}
function ComparisonResults({ comparison }) {
  const [first, second] = comparison;

  const currency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const rows = [
    {
      label: "Users",
      getValue: (s) => s.workload.users,
    },
    {
      label: "Storage",
      getValue: (s) => `${s.workload.storageGB} GB`,
    },
    {
      label: "Monthly Data Out",
      getValue: (s) => `${s.workload.dataOutGB} GB`,
    },
    {
      label: "OS Control",
      getValue: (s) => s.workload.needsOSControl ? "Yes" : "No",
    },
    {
      label: "Campus Restriction",
      getValue: (s) => s.workload.dataMustStayOnCampus ? "Yes" : "No",
    },
    {
      label: "Ready-made SaaS Available",
      getValue: (s) => s.workload.canUseOffTheShelfSaaS ? "Yes" : "No",
    },
    {
      label: "Hybrid Deployment Needed",
      getValue: (s) => s.workload.needsHybridDeployment ? "Yes" : "No",
    },
    {
      label: "Service Model",
      getValue: (s) => s.results.serviceModel,
    },
    {
      label: "Deployment Model",
      getValue: (s) => s.results.deploymentModel,
    },
  ];

  const costRows = [
    {
      label: "IaaS Small",
      getValue: (s) => s.results.costs.iaas.SMALL.monthlyCost,
    },
    {
      label: "IaaS Medium",
      getValue: (s) => s.results.costs.iaas.MEDIUM.monthlyCost,
    },
    {
      label: "IaaS Large",
      getValue: (s) => s.results.costs.iaas.LARGE.monthlyCost,
    },
    {
      label: "Reserved IaaS Small",
      getValue: (s) => s.results.costs.reservedIaas.SMALL.monthlyCost,
    },
    {
      label: "Reserved IaaS Medium",
      getValue: (s) => s.results.costs.reservedIaas.MEDIUM.monthlyCost,
    },
    {
      label: "Reserved IaaS Large",
      getValue: (s) => s.results.costs.reservedIaas.LARGE.monthlyCost,
    },
    {
      label: "PaaS",
      getValue: (s) => s.results.costs.paas.monthlyCost,
    },
    {
      label: "SaaS",
      getValue: (s) => s.results.costs.saas.monthlyCost,
    },
    {
      label: "On-Premise",
      getValue: (s) => s.results.costs.onPremise.monthlyCost,
    },
  ];

  return (
    <section className="mt-10 space-y-8">
      <div className="grid gap-5 md:grid-cols-2">
        {[first, second].map((scenario) => (
          <div
            key={scenario.id}
            className="rounded-xl border border-slate-800 bg-slate-900 p-6"
          >
            <h2 className="text-xl font-bold">{scenario.name}</h2>
            <p className="mt-2 break-all text-xs text-slate-500">
              ID: {scenario.id}
            </p>
          </div>
        ))}
      </div>

      <ComparisonTable
        title="Workload and Recommendations"
        rows={rows}
        first={first}
        second={second}
      />

      <ComparisonTable
        title="Monthly Cost Comparison"
        rows={costRows.map((row) => ({
          ...row,
          getValue: (scenario) => currency(row.getValue(scenario)),
        }))}
        first={first}
        second={second}
      />

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-2xl font-bold">Cost Analysis</h2>

        {(() => {
          function findCheapest(scenario) {
            const options = costRows.map((row) => ({
              name: row.label,
              cost: Number(row.getValue(scenario)),
            }));

            // Exclude On-Premise if its server cannot handle peak traffic.
            if (!scenario.results.costs.onPremise.capacitySufficient) {
              return options.filter((option) => option.name !== "On-Premise")
                .sort((a, b) => a.cost - b.cost)[0];
            }

            return options.sort((a, b) => a.cost - b.cost)[0];
          }

          const firstCheapest = findCheapest(first);
          const secondCheapest = findCheapest(second);

          const difference = Math.abs(
            firstCheapest.cost - secondCheapest.cost
          );

          return (
            <div className="mt-4 space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg bg-slate-800 p-4">
                  <h3 className="font-semibold text-blue-400">
                    {first.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Cheapest option: {firstCheapest.name}
                  </p>
                  <p className="mt-1 text-2xl font-bold">
                    {currency(firstCheapest.cost)}
                    <span className="text-sm font-normal text-slate-400">
                      {" "}/ month
                    </span>
                  </p>
                </div>

                <div className="rounded-lg bg-slate-800 p-4">
                  <h3 className="font-semibold text-blue-400">
                    {second.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Cheapest option: {secondCheapest.name}
                  </p>
                  <p className="mt-1 text-2xl font-bold">
                    {currency(secondCheapest.cost)}
                    <span className="text-sm font-normal text-slate-400">
                      {" "}/ month
                    </span>
                  </p>
                </div>
              </div>

              {difference === 0 ? (
                <p className="text-green-400">
                  Both scenarios have the same lowest estimated monthly cost.
                </p>
              ) : (
                <p className="text-green-400">
                  {firstCheapest.cost < secondCheapest.cost
                    ? first.name
                    : second.name}{" "}
                  is cheaper by {currency(difference)} per month when each
                  scenario uses its cheapest available pricing option.
                </p>
              )}
            </div>
          );
        })()}
      </div>
    </section>
  );
}

function ComparisonTable({ title, rows, first, second }) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
      <h2 className="p-6 text-xl font-bold">{title}</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-800 text-slate-300">
            <tr>
              <th className="p-4">Metric</th>
              <th className="p-4">{first.name}</th>
              <th className="p-4">{second.name}</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-slate-800">
                <td className="p-4 text-slate-400">{row.label}</td>
                <td className="p-4 font-semibold">{row.getValue(first)}</td>
                <td className="p-4 font-semibold">{row.getValue(second)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}