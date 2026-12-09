export async function onRequestPost({ request, env }) {
  const form = await request.formData();
  const password = String(form.get("password") || "");

  if (!env.SITE_PASSWORD || !env.ACCESS_TOKEN || password !== env.SITE_PASSWORD) {
    return new Response("That password doesn't match. Try again.", {
      status: 401,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }

  return new Response(null, {
    status: 302,
    headers: {
      "Location": "/",
      "Set-Cookie": `birthday_access=${env.ACCESS_TOKEN}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800`
    }
  });
}
