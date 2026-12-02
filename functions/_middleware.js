export async function onRequest(context) {
  const request = context.request;
  const url = new URL(request.url);

  if (url.pathname === "/" && request.method === "GET") {
    console.log(JSON.stringify({
      event: "shader_page_request",
      timestamp: new Date().toISOString(),
      path: url.pathname,
      method: request.method,
      country: request.cf?.country ?? "unknown",
      userAgent: request.headers.get("user-agent") ?? "unknown"
    }));
  }

  return context.next();
}
