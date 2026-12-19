export async function GET() {
  return Response.json({
    status: "healthy",
    application: "CloudWise",
    roll_no: "2500320101192",
    problem: "Problem 2 - CloudWise",
    commit: "d4ea649",
    timestamp: new Date().toISOString(),
  });
}
