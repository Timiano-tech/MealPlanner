// Shared fetch helper.

export async function getJson(url, timeoutMs = 15000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
            const error = new Error("Request failed with status " + res.status);
            error.status = res.status;
            throw error;
        }
        return await res.json();
    } finally {
        clearTimeout(timer);
    }
}
