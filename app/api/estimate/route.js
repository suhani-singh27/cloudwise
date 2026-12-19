import { NextResponse } from "next/server";
import { generateCloudWiseEstimate } from "../../../lib/engine.js";

export async function POST(request) {
  try {
    const workload = await request.json();

    if (
      !workload ||
      typeof workload !== "object" ||
      Array.isArray(workload)
    ) {
      return NextResponse.json(
        { error: "Invalid workload data." },
        { status: 400 }
      );
    }

    const result = generateCloudWiseEstimate(workload);

    return NextResponse.json(
      {
        success: true,
        result,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Estimate API error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Unable to generate estimate.",
      },
      { status: 400 }
    );
  }
}
