const TOKEN_KEY = "sunnext_token";

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function decodeToken() {
  const token = getToken();

  if (!token) return null;

  try {
    const payload = token.split(".")[1];

    const base64 = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const decoded = atob(base64);

    const json = decodeURIComponent(
      Array.from(decoded)
        .map((char) =>
          "%" + char.charCodeAt(0)
            .toString(16)
            .padStart(2, "0")
        )
        .join("")
    );

    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function isTokenValid() {
  const payload = decodeToken();

  if (!payload) return false;

  if (!payload.exp) return true;

  return payload.exp * 1000 > Date.now();
}