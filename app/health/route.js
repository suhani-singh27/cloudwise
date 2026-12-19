export async function GET() {
  return Response.json({
    status: "healthy",
    application: "CloudWise",
    timestamp: new Date().toISOString(),
  });
}
