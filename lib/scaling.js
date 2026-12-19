import { PARAMS } from "../config/params.js";

export function calculateRequiredInstances(traffic, capacity) {
  return Math.max(
    PARAMS.MIN_INSTANCES,
    Math.ceil(traffic / (capacity * PARAMS.TARGET_UTILISATION))
  );
}

export function simulateScaling(traffic, capacity, hourlyCost) {
  if (!Array.isArray(traffic) || traffic.length !== 24) {
    throw new Error("Traffic must contain exactly 24 hourly values.");
  }

  if (
    !Number.isFinite(capacity) ||
    capacity <= 0 ||
    !Number.isFinite(hourlyCost) ||
    hourlyCost < 0 ||
    traffic.some((value) => !Number.isFinite(value) || value < 0)
  ) {
    throw new Error("Invalid capacity, hourly cost, or traffic values.");
  }

  const requiredInstances = traffic.map((requests) =>
    calculateRequiredInstances(requests, capacity)
  );

  const peakInstances = Math.max(...requiredInstances);
  const hourlyResults = [];
  const slaBreachHours = [];

  let totalDynamicInstanceHours = 0;

  for (let hour = 0; hour < 24; hour++) {
    let activeInstances;

    if (hour === 0) {
      activeInstances = PARAMS.MIN_INSTANCES;
    } else {
      // Scale-up takes one hour; scale-down happens immediately.
      activeInstances = Math.min(
        requiredInstances[hour],
        requiredInstances[hour - 1]
      );

      activeInstances = Math.max(
        activeInstances,
        PARAMS.MIN_INSTANCES
      );
    }

    const availableCapacity =
      activeInstances * capacity * PARAMS.TARGET_UTILISATION;

    const breached = traffic[hour] > availableCapacity;

    if (breached) {
      slaBreachHours.push(hour);
    }

    totalDynamicInstanceHours += activeInstances;

    hourlyResults.push({
      hour,
      traffic: traffic[hour],
      requiredInstances: requiredInstances[hour],
      activeInstances,
      availableCapacity,
      slaBreach: breached,
    });
  }

  const fixedInstanceHours = peakInstances * 24;

  const dynamicCost = totalDynamicInstanceHours * hourlyCost;
  const fixedCost = fixedInstanceHours * hourlyCost;

  const moneySaved = fixedCost - dynamicCost;

  const overProvisioningWaste =
    fixedInstanceHours === 0
      ? 0
      : ((fixedInstanceHours - totalDynamicInstanceHours) /
          fixedInstanceHours) * 100;

  return {
    hourlyResults,
    requiredInstances,
    peakInstances,
    totalDynamicInstanceHours,
    fixedInstanceHours,
    dynamicCost,
    fixedCost,
    moneySaved,
    overProvisioningWaste,
    slaBreachHours,
  };
}
