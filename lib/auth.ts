import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";

// Un "token" simplu, generat din parola - suficient pentru un site mic cu un singur admin.
// Nu stocam parola in cookie, stocam un derivat al ei.
function sessionToken() {
  const password = process.env.ADMIN_PASSWORD ?? "";
  return Buffer.from(`admin:${password}`).toString("base64");
}

export function isValidPassword(input: string) {
  return input === process.env.ADMIN_PASSWORD;
}

export function setAdminCookie() {
  cookies().set(COOKIE_NAME, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 zile
  });
}

export function clearAdminCookie() {
  cookies().delete(COOKIE_NAME);
}

export function hasValidAdminCookie() {
  const cookie = cookies().get(COOKIE_NAME);
  return cookie?.value === sessionToken();
}

export { COOKIE_NAME };
