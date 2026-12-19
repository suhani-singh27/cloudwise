import { recommendCloudModel } from "./recommend.js";
import { calculateMonthlyCosts } from "./costs.js";
import { simulateScaling } from "./scaling.js";
import { RATE_CARD } from "../config/rateCard.js";

export function generateCloudWiseEstimate(workload) {

  // 1. CLOUD RECOMMENDATION
  const recommendation = recommendCloudModel(workload);

  // 2. MONTHLY COST COMPARISON
  const costs = calculateMonthlyCosts(workload);

  // 3. ELASTICITY SIMULATION

  const scaling = {
    iaas: {},
    paas: null,
  };

  // Simulate scaling for all IaaS VM sizes
  for (const size of ["SMALL", "MEDIUM", "LARGE"]) {
    const vm = RATE_CARD.IAAS[size];

    scaling.iaas[size] = simulateScaling(
      workload.traffic,
      vm.capacity,
      vm.hourlyCost
    );
  }

  // Simulate scaling for PaaS
  scaling.paas = simulateScaling(
    workload.traffic,
    RATE_CARD.PAAS.capacity,
    RATE_CARD.PAAS.hourlyCost
  );

  return {
    recommendation,
    costs,
    scaling,
  };
}