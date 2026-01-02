import { HttpError } from "./httpError";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const BASE_TOKEN = import.meta.env.VITE_API_TOKEN;

function withTimeout(ms, controller) {
  const id = setTimeout(() => controller.abort(), ms);
  return () => clearTimeout(id);
}

export async function request(path, { method = "GET", params, headers, body, signal } = {}) {
  const url = new URL(path, BASE_URL);

  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
    });
  }

  const controller = new AbortController();
  const timeoutClear = withTimeout(15000, controller);
  const mergedSignal = signal ?? controller.signal;

  try {
    const res = await fetch(url.toString(), {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(BASE_TOKEN ? { Authorization: `Bearer ${BASE_TOKEN}` } : {}),
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: mergedSignal,
    });

    const contentType = res.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await res.json().catch(() => null) : await res.text();

    if (!res.ok) {
      throw new HttpError("Request failed", { status: res.status, data });
    }

    return data;
  } finally {
    timeoutClear();
  }
}
