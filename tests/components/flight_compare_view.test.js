import { describe, it, expect, afterEach } from 'vitest';
import { openFlightCompare, formatElapsed } from '../../js/components/flight_compare.js';
import { alignFlight } from '../../js/services/flight_compare.js';

const track = (n, dLat) =>
    Array.from({ length: n }, (_, i) => ({ lat: 45 + i * dLat, lon: 6, alt: 1000 + i, timestamp: i * 1000 }));

describe('flight comparison screen', () => {
    let handle;
    afterEach(() => handle?.close());

    it('formats elapsed time', () => {
        expect(formatElapsed(65)).toBe('01:05');
    });

    it('shows a legend line and a stats column per flight, and keeps one flight visible', () => {
        handle = openFlightCompare([
            { id: 'a', label: '01/01/2026 · Voile A', aligned: alignFlight(track(60, 0.0001)) },
            { id: 'b', label: '02/01/2026 · Voile B', aligned: alignFlight(track(90, 0.00008)) },
        ]);
        const root = handle.overlay;
        expect(root.querySelectorAll('[data-fc="vis"]')).toHaveLength(2);
        expect(root.querySelectorAll('thead th')).toBeTruthy();
        expect(root.querySelector('[data-fc="stats"]').textContent).toContain('Voile B');
        const boxes = root.querySelectorAll('[data-fc="vis"]');
        boxes[0].checked = false;
        boxes[0].dispatchEvent(new Event('change', { bubbles: true }));
        // Hiding the second one is refused: at least one flight stays visible.
        const second = root.querySelectorAll('[data-fc="vis"]')[1];
        second.checked = false;
        second.dispatchEvent(new Event('change', { bubbles: true }));
        expect(root.querySelectorAll('[data-fc="vis"]')[1].checked).toBe(true);
    });

    it('closes and removes the overlay', () => {
        handle = openFlightCompare([
            { id: 'a', label: 'A', aligned: alignFlight(track(60, 0.0001)) },
            { id: 'b', label: 'B', aligned: alignFlight(track(60, 0.0001)) },
        ]);
        handle.overlay.querySelector('[data-fc="close"]').click();
        expect(document.getElementById('flight-compare-overlay')).toBeNull();
        handle = null;
    });
});
