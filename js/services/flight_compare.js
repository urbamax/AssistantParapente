/**
 * SERVICE - Flight comparison (spec 065)
 * Pure functions: same-site grouping, alignment of IGC traces on time since take-off, derived
 * series (speed, vario, estimated g), stats and cursor sampling. No DOM, no storage.
 */

export const MAX_COMPARED_FLIGHTS = 6;
const WINDOW_S = 5;

const toRad = (d) => (d * Math.PI) / 180;

/** Haversine distance in metres. */
export function distanceM(a, b) {
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * 6371000 * Math.asin(Math.min(1, Math.sqrt(h)));
}

function bearing(a, b) {
    const y = Math.sin(toRad(b.lon - a.lon)) * Math.cos(toRad(b.lat));
    const x =
        Math.cos(toRad(a.lat)) * Math.sin(toRad(b.lat)) -
        Math.sin(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.cos(toRad(b.lon - a.lon));
    return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

/** Site name without case, accents and extra spaces. */
export function normalizeSiteName(name) {
    return String(name || '')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim();
}

/** Same-site key of a flight: siteId when linked to the sites database, else normalised name. '' if none. */
export function siteKeyOf(flight) {
    if (!flight) return '';
    if (flight.siteId) return `id:${flight.siteId}`;
    const name = normalizeSiteName(flight.site || flight.lieu);
    return name ? `name:${name}` : '';
}

/** Whether a flight with a trace can be ticked given the already selected flights. */
export function canSelect(selectedFlights, flight) {
    if (!flight || flight.type !== 'vol') return false;
    if (!selectedFlights.length) return Boolean(siteKeyOf(flight));
    const key = siteKeyOf(selectedFlights[0]);
    // A flight linked by id and another known only by name can still be the same site.
    const sameKey = siteKeyOf(flight) === key;
    const sameName =
        normalizeSiteName(flight.site || flight.lieu) ===
        normalizeSiteName(selectedFlights[0].site || selectedFlights[0].lieu);
    return Boolean(key) && (sameKey || sameName);
}

/**
 * Cuts the trace from take-off to landing and derives, per point, elapsed time, speed (km/h),
 * vario (m/s) and an estimated g load (from the ground-track turn rate).
 * @param {Array<{lat:number,lon:number,alt:number,timestamp:number}>} points
 * @param {number} [takeoffIndex]
 * @param {number} [landingIndex]
 */
export function alignFlight(points, takeoffIndex = 0, landingIndex = points.length - 1) {
    const raw = (points || []).slice(takeoffIndex, landingIndex + 1);
    // Strictly increasing timestamps only (backwards or duplicated fixes are dropped).
    const pts = [];
    for (const p of raw) {
        if (![p?.lat, p?.lon, p?.alt, p?.timestamp].every(Number.isFinite)) continue;
        if (pts.length && p.timestamp <= pts[pts.length - 1].timestamp) continue;
        pts.push(p);
    }
    if (pts.length < 2) return null;
    const t0 = pts[0].timestamp;
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + distanceM(pts[i - 1], pts[i]));
    const tS = pts.map((p) => (p.timestamp - t0) / 1000);

    const samples = pts.map((p, i) => {
        let lo = i;
        while (lo > 0 && tS[i] - tS[lo - 1] <= WINDOW_S) lo--;
        let hi = i;
        while (hi < pts.length - 1 && tS[hi + 1] - tS[i] <= WINDOW_S) hi++;
        const dt = tS[hi] - tS[lo];
        const speed = dt > 0 ? ((cum[hi] - cum[lo]) / dt) * 3.6 : 0;
        const vario = dt > 0 ? (pts[hi].alt - pts[lo].alt) / dt : 0;
        let g = 1;
        if (hi - lo >= 2 && dt > 0) {
            let dh = bearing(pts[hi - 1], pts[hi]) - bearing(pts[lo], pts[lo + 1]);
            if (dh > 180) dh -= 360;
            if (dh < -180) dh += 360;
            const omega = toRad(dh) / (dt / 2);
            g = Math.sqrt(1 + (((speed / 3.6) * omega) / 9.81) ** 2);
        }
        return {
            t: tS[i],
            lat: p.lat,
            lon: p.lon,
            alt: p.alt,
            dist: cum[i],
            speed,
            vario,
            g: Math.min(g, 5),
            ts: p.timestamp,
        };
    });
    return { samples, durationS: tS[tS.length - 1], startTimestamp: t0 };
}

/** Stats shown in the comparison table; null for a value that cannot be computed. */
export function flightStats(aligned) {
    if (!aligned) return null;
    const s = aligned.samples;
    const maxAlt = Math.max(...s.map((p) => p.alt));
    return {
        durationS: aligned.durationS,
        distanceKm: s[s.length - 1].dist / 1000,
        maxAlt,
        gain: Math.max(0, maxAlt - s[0].alt),
        maxVario: Math.max(...s.map((p) => p.vario)),
    };
}

/** Index (per row key) of the best value among rows (highest wins); ignores nulls. */
export function bestRowIndexes(rows, keys = ['durationS', 'distanceKm', 'maxAlt', 'gain', 'maxVario']) {
    const best = {};
    for (const key of keys) {
        let bi = -1;
        rows.forEach((r, i) => {
            const v = r?.[key];
            if (Number.isFinite(v) && (bi === -1 || v > rows[bi][key])) bi = i;
        });
        best[key] = rows.filter((r) => r && r[key] === rows[bi]?.[key]).length > 1 && rows.length > 1 ? -1 : bi;
    }
    return best;
}

/** Interpolated sample at elapsed seconds t, or null past the end of the flight. */
export function sampleAt(aligned, t) {
    if (!aligned || t < 0 || t > aligned.durationS) return null;
    const s = aligned.samples;
    let lo = 0;
    let hi = s.length - 1;
    while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (s[mid].t <= t) lo = mid;
        else hi = mid;
    }
    const a = s[lo];
    const b = s[hi];
    const k = b.t === a.t ? 0 : (t - a.t) / (b.t - a.t);
    const mix = (key) => a[key] + (b[key] - a[key]) * k;
    return {
        t,
        lat: mix('lat'),
        lon: mix('lon'),
        alt: mix('alt'),
        speed: mix('speed'),
        vario: mix('vario'),
        g: mix('g'),
    };
}

/** Keeps at most `max` evenly spread samples (always the first and last), for drawing only. */
export function thin(samples, max = 1500) {
    if (samples.length <= max) return samples;
    const step = (samples.length - 1) / (max - 1);
    return Array.from({ length: max }, (_, i) => samples[Math.round(i * step)]);
}
