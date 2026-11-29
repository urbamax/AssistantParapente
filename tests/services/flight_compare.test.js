import { describe, it, expect } from 'vitest';
import {
    alignFlight,
    flightStats,
    sampleAt,
    thin,
    siteKeyOf,
    canSelect,
    bestRowIndexes,
} from '../../js/services/flight_compare.js';

// Straight line north at 10 m/s, 1 Hz, climbing 1 m/s for 30 s then sinking 2 m/s.
const track = (n = 60, t0 = 1_000_000, dLat = 10 / 111195) =>
    Array.from({ length: n }, (_, i) => ({
        lat: 45 + i * dLat,
        lon: 6,
        alt: 1000 + (i <= 30 ? i : 30 - (i - 30) * 2),
        timestamp: t0 + i * 1000,
    }));

describe('site grouping', () => {
    it('uses siteId first, else a normalised name', () => {
        expect(siteKeyOf({ siteId: 'a1', site: 'X' })).toBe('id:a1');
        expect(siteKeyOf({ site: '  Treuil  Valhuon ' })).toBe(siteKeyOf({ site: 'treuil valhuon' }));
        expect(siteKeyOf({ site: 'Pénély' })).toBe('name:penely');
        expect(siteKeyOf({})).toBe('');
    });
    it('only lets same-site flights be ticked', () => {
        const a = { type: 'vol', siteId: 's1', site: 'Pente' };
        expect(canSelect([], a)).toBe(true);
        expect(canSelect([a], { type: 'vol', siteId: 's1', site: 'Pente' })).toBe(true);
        expect(canSelect([a], { type: 'vol', site: 'pente' })).toBe(true);
        expect(canSelect([a], { type: 'vol', siteId: 's2', site: 'Autre' })).toBe(false);
        expect(canSelect([a], { type: 'sol', site: 'Pente' })).toBe(false);
    });
});

describe('alignFlight', () => {
    it('aligns on take-off and derives speed, vario and g', () => {
        const pts = [{ lat: 0, lon: 0, alt: 0, timestamp: 0 }, ...track()];
        const al = alignFlight(pts, 1, pts.length - 1);
        expect(al.samples[0].t).toBe(0);
        expect(al.durationS).toBe(59);
        const mid = sampleAt(al, 15);
        expect(mid.speed).toBeCloseTo(36, 0);
        expect(mid.vario).toBeCloseTo(1, 1);
        expect(mid.g).toBeCloseTo(1, 1);
        expect(sampleAt(al, 50).vario).toBeCloseTo(-2, 1);
    });
    it('drops backwards timestamps and returns null for too few points', () => {
        const pts = track(5);
        pts.splice(2, 0, { ...pts[1], timestamp: pts[1].timestamp - 500 });
        expect(alignFlight(pts).samples).toHaveLength(5);
        expect(alignFlight(pts.slice(0, 1))).toBeNull();
    });
});

describe('stats and sampling', () => {
    it('computes the five table values from the cut flight', () => {
        const st = flightStats(alignFlight(track()));
        expect(st.durationS).toBe(59);
        expect(st.maxAlt).toBe(1030);
        expect(st.gain).toBe(30);
        expect(st.distanceKm).toBeCloseTo(0.59, 2);
        expect(st.maxVario).toBeGreaterThan(0.9);
        expect(st.maxVario).toBeLessThan(1.1);
    });
    it('samples null past the end and interpolates inside', () => {
        const al = alignFlight(track());
        expect(sampleAt(al, 60)).toBeNull();
        expect(sampleAt(al, 10.5).alt).toBeCloseTo(1010.5, 5);
    });
    it('highlights the best value, nothing on a tie', () => {
        const best = bestRowIndexes([
            { durationS: 100, gain: 5 },
            { durationS: 200, gain: 5 },
        ]);
        expect(best.durationS).toBe(1);
        expect(best.gain).toBe(-1);
    });
    it('thins keeping both ends', () => {
        const s = Array.from({ length: 5000 }, (_, i) => ({ t: i }));
        const th = thin(s, 100);
        expect(th).toHaveLength(100);
        expect(th[0].t).toBe(0);
        expect(th[99].t).toBe(4999);
    });
});
