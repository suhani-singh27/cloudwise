import { generateCloudWiseEstimate } from "./lib/engine.js";

const workload = {
  users: 100,
  storageGB: 50,
  dataOutGB: 20,
  needsOSControl: false,
  dataMustStayOnCampus: false,
  canUseOffTheShelfSaaS: false,
  needsHybridDeployment: false,

  traffic: [
    5,3,2,2,3,5,15,40,80,120,150,100,
    70,90,130,150,100,50,25,15,10,8,6,5
  ],
};

const result = generateCloudWiseEstimate(workload);

console.log("RECOMMENDATION:");
console.log(result.recommendation);

console.log("\nMONTHLY COSTS:");
console.log(result.costs);

console.log("\nSCALING RESULTS:");
console.log(JSON.stringify(result.scaling, null, 2));
