export const RATE_CARD = {
  IAAS: {
    SMALL: {
      name: "IaaS VM Small",
      vCPU: 2,
      RAM_GB: 4,
      capacity: 100,
      hourlyCost: 4,
    },
    MEDIUM: {
      name: "IaaS VM Medium",
      vCPU: 4,
      RAM_GB: 8,
      capacity: 200,
      hourlyCost: 8,
    },
    LARGE: {
      name: "IaaS VM Large",
      vCPU: 8,
      RAM_GB: 16,
      capacity: 400,
      hourlyCost: 16,
    },
    RESERVED_DISCOUNT: 0.40,
  },

  PAAS: {
    name: "PaaS App Instance",
    capacity: 150,
    hourlyCost: 6,
  },

  SAAS: {
    name: "SaaS",
    costPerUserPerMonth: 150,
  },

  ON_PREMISE: {
    name: "On-Premise Server",
    oneTimeCost: 240000,
    monthlyPowerAndUpkeep: 3000,
  },

  STORAGE: {
    costPerGBPerMonth: 2,
  },

  DATA_TRANSFER: {
    costPerGB: 5,
  },
};
