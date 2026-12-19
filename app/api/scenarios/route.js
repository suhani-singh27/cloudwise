import { NextResponse } from "next/server";
import { sql } from "../../../lib/db.js";

// GET: Retrieve all saved scenarios
export async function GET() {
  try {
    if (!sql) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 500 }
      );
    }

    const rows = await sql`
      SELECT id, name, created_at, workload, results
      FROM scenarios
      ORDER BY created_at DESC
    `;

    return NextResponse.json({
      success: true,
      scenarios: rows,
    });
  } catch (error) {
    console.error("Scenario listing error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve scenarios." },
      { status: 500 }
    );
  }
}

// POST: Save a new scenario
export async function POST(request) {
  try {
    if (!sql) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { name, workload, results } = body;

    if (
      !name ||
      !workload ||
      !results ||
      typeof name !== "string" ||
      name.trim().length === 0
    ) {
      return NextResponse.json(
        { error: "Name, workload, and results are required." },
        { status: 400 }
      );
    }

    const rows = await sql`
      INSERT INTO scenarios (name, workload, results)
      VALUES (
        ${name.trim()},
        ${JSON.stringify(workload)}::jsonb,
        ${JSON.stringify(results)}::jsonb
      )
      RETURNING id, name, created_at
    `;

    return NextResponse.json(
      {
        message: "Scenario saved successfully.",
        scenario: rows[0],
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Scenario save error:", error);

    return NextResponse.json(
      { error: "Unable to save scenario." },
      { status: 500 }
    );
  }
}