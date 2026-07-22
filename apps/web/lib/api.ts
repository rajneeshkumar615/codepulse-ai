const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

if (!BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not defined");
}

function getHeaders(customHeaders: HeadersInit = {}) {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...customHeaders,
  };
}

async function handleResponse(res: Response) {
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    console.error("API ERROR RESPONSE:", data);

    throw new Error(
      data?.message ||
      data?.error ||
      `API Error ${res.status}`
    );
  }

  return data;
}

export async function apiGet(path: string) {
  const res = await fetch(`${BASE_URL}${path}`, {
    cache: "no-store",
    headers: getHeaders(),
  });

  return handleResponse(res);
}

export async function apiPost(
  path: string,
  body?: any
) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: getHeaders(),
    body:
      body !== undefined
        ? JSON.stringify(body)
        : undefined,
  });

  return handleResponse(res);
}

export async function apiPut(path: string, body: any) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(body),
  });

  return handleResponse(res);
}

export async function apiDelete(path: string) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "DELETE",
    headers: getHeaders(),
  });

  return handleResponse(res);
}

export async function getAnalysisHistory(projectId: string) {
  return apiGet(`/api/projects/${projectId}/analysis/history`);
}