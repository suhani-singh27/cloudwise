import { NextResponse } from "next/server";
import { sql } from "../../../../lib/db.js";

export async function GET(request, { params }) {
  try {
    if (!sql) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 500 }
      );
    }

    const { id } = await params;

    const rows = await sql`
      SELECT id, name, workload, results, created_at
      FROM scenarios
      WHERE id = ${id}::uuid
    `;

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Scenario not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      scenario: rows[0],
    });
  } catch (error) {
    console.error("Scenario retrieval error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve scenario." },
      { status: 500 }
    );
  }
}
