import { PARAMS } from "../config/params.js";
import { RATE_CARD } from "../config/rateCard.js";

function calculateInstances(traffic, capacity) {
  return Math.max(
    PARAMS.MIN_INSTANCES,
    Math.ceil(traffic / (capacity * PARAMS.TARGET_UTILISATION))
  );
}

function calculateComputeCosts(traffic) {
  const iaas = {};
  const reservedIaas = {};

  const vmSizes = ["SMALL", "MEDIUM", "LARGE"];

  for (const size of vmSizes) {
    const vm = RATE_CARD.IAAS[size];

    let dailyInstanceHours = 0;
    let peakInstances = 0;

    for (const requests of traffic) {
      const instances = calculateInstances(requests, vm.capacity);

      dailyInstanceHours += instances;
      peakInstances = Math.max(peakInstances, instances);
    }

    // Convert daily instance hours into monthly instance hours.
    const monthlyInstanceHours =
      dailyInstanceHours * PARAMS.DAYS_PER_MONTH;

    iaas[size] = {
      instanceHours: monthlyInstanceHours,
      computeCost: monthlyInstanceHours * vm.hourlyCost,
    };

    // Reserved instances are charged for all 720 hours.
    const reservedInstanceHours =
      peakInstances * PARAMS.HOURS_PER_MONTH;

    reservedIaas[size] = {
      instances: peakInstances,
      instanceHours: reservedInstanceHours,
      computeCost:
        reservedInstanceHours *
        vm.hourlyCost *
        (1 - RATE_CARD.IAAS.RESERVED_DISCOUNT),
    };
  }

  // PaaS calculation
  let dailyPaasInstanceHours = 0;

  for (const requests of traffic) {
    dailyPaasInstanceHours += calculateInstances(
      requests,
      RATE_CARD.PAAS.capacity
    );
  }

  const paasInstanceHours =
    dailyPaasInstanceHours * PARAMS.DAYS_PER_MONTH;

  const paas = {
    instanceHours: paasInstanceHours,
    computeCost: paasInstanceHours * RATE_CARD.PAAS.hourlyCost,
  };

  return {
    iaas,
    reservedIaas,
    paas,
  };
}

export function calculateMonthlyCosts(workload) {
  const {
    traffic,
    users,
    storageGB,
    dataOutGB,
  } = workload;

  if (
    !Array.isArray(traffic) ||
    traffic.length !== 24 ||
    traffic.some((value) => !Number.isFinite(value) || value < 0) ||
    !Number.isFinite(users) ||
    users < 0 ||
    !Number.isFinite(storageGB) ||
    storageGB < 0 ||
    !Number.isFinite(dataOutGB) ||
    dataOutGB < 0
  ) {
    throw new Error("Invalid workload data.");
  }

  const compute = calculateComputeCosts(traffic);

  const storageCost =
    storageGB * RATE_CARD.STORAGE.costPerGBPerMonth;

  const transferCost =
    dataOutGB * RATE_CARD.DATA_TRANSFER.costPerGB;

  // IaaS
  const iaas = {};

  for (const size of ["SMALL", "MEDIUM", "LARGE"]) {
    const item = compute.iaas[size];

    iaas[size] = {
      ...item,
      storageCost,
      transferCost,
      monthlyCost: item.computeCost + storageCost + transferCost,
    };
  }

  // Reserved IaaS
  const reservedIaas = {};

  for (const size of ["SMALL", "MEDIUM", "LARGE"]) {
    const item = compute.reservedIaas[size];

    reservedIaas[size] = {
      ...item,
      storageCost,
      transferCost,
      monthlyCost: item.computeCost + storageCost + transferCost,
    };
  }

  // PaaS
  const paas = {
    ...compute.paas,
    storageCost,
    transferCost,
    monthlyCost:
      compute.paas.computeCost + storageCost + transferCost,
  };

  // SaaS
  const saasComputeCost =
    users * RATE_CARD.SAAS.costPerUserPerMonth;

  const saas = {
    computeCost: saasComputeCost,
    storageCost,
    transferCost,
    monthlyCost: saasComputeCost + storageCost + transferCost,
  };

  // On-premise
  const capitalAmortization =
    RATE_CARD.ON_PREMISE.oneTimeCost /
    PARAMS.ON_PREM_AMORTIZATION_MONTHS;

  const upkeepCost =
    RATE_CARD.ON_PREMISE.monthlyPowerAndUpkeep;

  const onPremiseComputeCost =
    capitalAmortization + upkeepCost;

  const onPremCapacity =
    RATE_CARD.IAAS.LARGE.capacity *
    PARAMS.TARGET_UTILISATION;

  const peakTraffic = Math.max(...traffic);

  const onPremise = {
    computeCost: onPremiseComputeCost,
    capitalAmortization,
    upkeepCost,
    storageCost,
    transferCost,
    monthlyCost:
      onPremiseComputeCost + storageCost + transferCost,
    capacity: onPremCapacity,
    peakTraffic,
    capacitySufficient: peakTraffic <= onPremCapacity,
  };

  return {
    iaas,
    reservedIaas,
    paas,
    saas,
    onPremise,
  };
}