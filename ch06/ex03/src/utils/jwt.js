// utils/jwt.js
export function createFakeJWT(payload = {}, expiresIn = 60 * 60) {
  const header = { alg: "HS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const p = { ...payload, iat: now, exp: now + expiresIn };
  const b = (o) => btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  return `${b(header)}.${b(p)}.signature`;
}

export function parseFakeJWT(token) {
  try {
    const [, payload] = token.split(".");
    return JSON.parse(decodeURIComponent(escape(atob(payload))));
  } catch (e) {
    return null;
  }
}

export function isExpired(token) {
  const p = parseFakeJWT(token);
  if (!p || !p.exp) return true;
  return Math.floor(Date.now() / 1000) >= p.exp;
}
