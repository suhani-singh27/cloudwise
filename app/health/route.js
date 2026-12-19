export async function GET() {
  return Response.json({
    status: "healthy",
    application: "CloudWise",
    roll_no: "2500320101192",
    problem: "Problem 2 - CloudWise",
    commit: process.env.VERCEL_GIT_COMMIT_SHA || "local",
    timestamp: new Date().toISOString(),
  });
}
