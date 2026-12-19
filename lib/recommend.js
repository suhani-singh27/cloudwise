export function recommendCloudModel(workload) {
  const {
    needsOSControl,
    dataMustStayOnCampus,
    canUseOffTheShelfSaaS = false,
    needsHybridDeployment = false,
  } = workload;

  // SERVICE MODEL RECOMMENDATION

  let serviceModel;
  let serviceReason;

  if (needsOSControl) {
    serviceModel = "IaaS";
    serviceReason =
      "IaaS is recommended because the workload requires OS-level control.";
  } else if (canUseOffTheShelfSaaS) {
    serviceModel = "SaaS";
    serviceReason =
      "SaaS is recommended because an existing ready-made software solution is suitable.";
  } else {
    serviceModel = "PaaS";
    serviceReason =
      "PaaS is recommended because the application needs a managed platform without requiring OS-level control.";
  }

  // DEPLOYMENT MODEL RECOMMENDATION

  let deploymentModel;
  let deploymentReason;

  if (needsHybridDeployment && dataMustStayOnCampus) {
    deploymentModel = "Hybrid Cloud";
    deploymentReason =
      "Hybrid Cloud is recommended because sensitive data can remain on campus while other application components use public cloud resources.";
  } else if (dataMustStayOnCampus) {
    deploymentModel = "Private Cloud";
    deploymentReason =
      "Private Cloud is recommended because the workload requires data to remain on campus.";
  } else {
    deploymentModel = "Public Cloud";
    deploymentReason =
      "Public Cloud is recommended because there is no campus data-residency restriction.";
  }

  return {
    serviceModel,
    serviceReason,
    deploymentModel,
    deploymentReason,
  };
}