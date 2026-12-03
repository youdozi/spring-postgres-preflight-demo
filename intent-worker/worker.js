const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PostgreSQL preflight experiment</title><style>body{font:18px/1.6 system-ui;max-width:42rem;margin:4rem auto;padding:0 1.5rem;color:#172538}h1{line-height:1.15}a{color:#1653a5}.box{padding:1.2rem;background:#edf4f8;border-left:4px solid #1653a5}button{padding:.7rem 1rem;font:inherit;cursor:pointer}</style></head><body><main><h1>Catch a migration failure before release</h1><p>Explore a minimal Spring Boot, Flyway and temporary PostgreSQL preflight in GitHub Actions.</p><p><a href="https://github.com/youdozi/spring-postgres-preflight-demo">View the demo and Actions runs</a></p><div class="box"><strong>Expected price: $19, one-time.</strong><p>This is a purchase-intent experiment. No order or payment is available yet.</p><form method="post" action="ACTION"><button type="submit">I would consider buying at $19</button></form><p>Your click is an expression of interest, not an order or commitment.</p></div><p>We count page visits and button responses, not unique people. This app stores only these counts and does not read or store IP addresses, use cookies, or require login. Cloudflare may process IP addresses or include them in its service logs to operate its network; see <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</a>.</p><p>This demo checks a migration and application read; it does not prove rollback safety for your application or production database.</p></main></body></html>`;
const headers = {"content-type":"text/html; charset=utf-8", "cache-control":"no-store", "referrer-policy":"no-referrer", "x-content-type-options":"nosniff"};
export default { async fetch(request, env) {
 const path = new URL(request.url).pathname;
 const scope = path.startsWith("/test") ? "test" : "live";
 if (request.method === "GET" && (path === "/" || path === "/test")) {
  try { await env.DB.prepare("UPDATE counts SET visits = visits + 1 WHERE scope = ?").bind(scope).run(); } catch { return new Response("Counting unavailable. Please try later.", {status:503,headers}); }
  return new Response(page.replace("ACTION", scope === "test" ? "/test/intent" : "/intent"), {headers});
 }
 if (request.method === "POST" && (path === "/intent" || path === "/test/intent")) {
  try { await env.DB.prepare("UPDATE counts SET intents = intents + 1 WHERE scope = ?").bind(scope).run(); } catch { return new Response("Response not recorded. Please try later.", {status:503,headers}); }
  return new Response("<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><title>Thank you</title><p>Thank you. Your interest was recorded; no order or payment was made.</p></html>", {headers});
 }
 if (request.method === "GET" && (path === "/counts" || path === "/test/counts")) {
  const row = await env.DB.prepare("SELECT visits, intents FROM counts WHERE scope = ?").bind(scope).first();
  return Response.json(row, {headers:{"cache-control":"no-store"}});
 }
 return new Response("Not found", {status:404,headers:{"cache-control":"no-store"}});
}};
