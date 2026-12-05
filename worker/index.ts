import handler from "vinext/server/fetch-handler";

// Preserve Vinext's server interface and streaming response body. Avoid frame
// restrictions here: the private Site must remain embeddable in its preview.
export default {
  ...handler,
  async fetch(request: Request, env: Record<string, unknown>, context: ExecutionContext): Promise<Response> {
    const response: Response = await handler.fetch(request, env, context);
    if (response.status === 101) return response;
    const secured = new Response(response.body, response);
    const headers = secured.headers;
    if (!headers.has("X-Content-Type-Options")) headers.set("X-Content-Type-Options", "nosniff");
    if (!headers.has("Referrer-Policy")) headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    if (!headers.has("Permissions-Policy")) headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    if (!headers.has("Content-Security-Policy")) headers.set("Content-Security-Policy", "base-uri 'self'; object-src 'none'");
    if (new URL(request.url).protocol === "https:" && !headers.has("Strict-Transport-Security")) headers.set("Strict-Transport-Security", "max-age=31536000");
    return secured;
  },
};
