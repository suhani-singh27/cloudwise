import { recommendCloudModel } from "./lib/recommend.js";

const testCases = [
  {
    name: "Normal application",
    workload: {
      needsOSControl: false,
      dataMustStayOnCampus: false
    }
  },
  {
    name: "OS control required",
    workload: {
      needsOSControl: true,
      dataMustStayOnCampus: false
    }
  },
  {
    name: "Campus data restriction",
    workload: {
      needsOSControl: false,
      dataMustStayOnCampus: true
    }
  },
  {
    name: "Hybrid deployment",
    workload: {
      needsOSControl: false,
      dataMustStayOnCampus: true,
      needsHybridDeployment: true
    }
  }
];

for (const test of testCases) {
  console.log("\n" + test.name);
  console.log(recommendCloudModel(test.workload));
}
