type RateLimitInfo = {
    count: number;
    start: number;
};

const MAX_ENTRIES = 5000;
const rateLimits = new Map<string, RateLimitInfo>();

// Kept in memory, so each server instance counts on its own.
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
    const now = Date.now();
    const info = rateLimits.get(key);

    if (info && now - info.start <= windowMs) {
        if (info.count >= limit) return false;
        info.count += 1;
        return true;
    }

    if (rateLimits.size >= MAX_ENTRIES) {
        rateLimits.forEach((value, k) => {
            if (now - value.start > windowMs) rateLimits.delete(k);
        });
        if (rateLimits.size >= MAX_ENTRIES) return false;
    }

    rateLimits.set(key, { count: 1, start: now });
    return true;
}
