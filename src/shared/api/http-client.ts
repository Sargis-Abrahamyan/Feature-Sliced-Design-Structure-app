type RequestOptions = Omit<RequestInit, "method" | "body"> & {
    params?: Record<string, unknown>;
    body?: unknown;
};

async function request<T>(
    url: string,
    method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH",
    options: RequestOptions = {}
): Promise<T> {
    let finalUrl = `${process.env.NEXT_PUBLIC_API_URL || ""}${url}`;

    if (options.params && method === "GET") {
        const query = new URLSearchParams(
            Object.entries(options.params).map(([k, v]) => [k, String(v)])
        ).toString();
        finalUrl += `?${query}`;
    }

    const res = await fetch(finalUrl, {
        method,
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
        signal: options.signal, // optional abort
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status} ${res.statusText}`);
    }

    const text = await res.text();
    return text ? JSON.parse(text) : ({} as T);
}

// Export helper methods
export const httpClient = {
    get: <T>(url: string, options?: RequestOptions) => request<T>(url, "GET", options),
    post: <T>(url: string, options?: RequestOptions) => request<T>(url, "POST", options),
    put: <T>(url: string, options?: RequestOptions) => request<T>(url, "PUT", options),
    patch: <T>(url: string, options?: RequestOptions) => request<T>(url, "PATCH", options),
    delete: <T>(url: string, options?: RequestOptions) => request<T>(url, "DELETE", options),
};
