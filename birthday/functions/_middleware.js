export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname;

  // The login page and unlock endpoint must remain reachable without a cookie.
  if (path === "/login" || path === "/login.html" || path === "/api/unlock") {
    return context.next();
  }

  const cookie = context.request.headers.get("Cookie") || "";
  const expected = context.env.ACCESS_TOKEN;
  if (expected && cookie.split(";").some(part => part.trim() === `birthday_access=${expected}`)) {
    return context.next();
  }

  return Response.redirect(new URL("/login", url), 302);
}
