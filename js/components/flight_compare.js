/**
 * Component - Flight comparison screen (spec 065)
 * Full-screen overlay: Leaflet map with one track per flight, Syride-like profile panels
 * (altitude / speed / vario / g, one curve per flight, time since take-off), cursor readout
 * synced with the map, time-synchronised replay and a side-by-side stats table.
 * All maths live in services/flight_compare.js; this file only draws.
 */
import { escapeHTML } from '../core/security.js';
import { t } from '../utils/i18n.js';
import { sampleAt, thin, flightStats, bestRowIndexes } from '../services/flight_compare.js';

const COLORS = ['#e11d48', '#2563eb', '#16a34a', '#f59e0b', '#9333ea', '#0891b2'];
const SERIES = {
    alt: { key: 'alt', unit: 'm', digits: 0 },
    speed: { key: 'speed', unit: 'km/h', digits: 0 },
    vario: { key: 'vario', unit: 'm/s', digits: 1 },
    g: { key: 'g', unit: 'g', digits: 1 },
};
const PANEL_H = 120;
const tc = (key, params) => t(`logbook.compare.${key}`, params);

export const formatElapsed = (s) => {
    const total = Math.max(0, Math.round(s));
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
};
const fmt = (v, digits) => (Number.isFinite(v) ? v.toFixed(digits).replace('.', ',') : '—');

/**
 * @param {Array<{id:string,label:string,aligned:any}>} flights flights with an aligned trace
 */
export function openFlightCompare(flights) {
    const state = {
        flights: flights.map((f, i) => ({
            ...f,
            color: COLORS[i % COLORS.length],
            visible: true,
            stats: flightStats(f.aligned),
        })),
        series: new Set(['alt']),
        cursor: 0,
        playing: false,
        speed: 5,
        follow: true,
        raf: 0,
        last: 0,
        map: null,
        layers: [],
        markers: [],
    };
    const overlay = document.createElement('div');
    overlay.id = 'flight-compare-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.style.cssText =
        'position:fixed;inset:0;z-index:150000;background:var(--bg-app,#0b1120);color:var(--text-main,#fff);overflow-y:auto;-webkit-overflow-scrolling:touch;';
    const btn =
        'border:1px solid var(--border-light,#ccc);background:transparent;color:inherit;border-radius:6px;padding:6px 10px;cursor:pointer;font-size:0.85rem;';
    overlay.innerHTML = `
        <div style="max-width:1000px;margin:0 auto;padding:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <h2 style="margin:0;font-size:1.1rem;">${escapeHTML(tc('title'))}</h2>
                <button type="button" data-fc="close" style="${btn}" aria-label="${escapeHTML(tc('close'))}">✕ ${escapeHTML(tc('close'))}</button>
            </div>
            <div data-fc="legend" style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;"></div>
            <div data-fc="map" style="height:min(55vh,460px);border-radius:8px;border:1px solid var(--border-light,#ccc);"></div>
            <div data-fc="stats" style="overflow-x:auto;margin-top:12px;"></div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:12px;">
                <button type="button" data-fc="play" style="${btn}"></button>
                <button type="button" data-fc="stop" style="${btn}">■ ${escapeHTML(tc('stop'))}</button>
                <select data-fc="speed" aria-label="${escapeHTML(tc('replaySpeed'))}" style="${btn}">
                    <option value="1">×1</option><option value="5" selected>×5</option><option value="10">×10</option>
                </select>
                <label style="display:inline-flex;gap:4px;align-items:center;font-size:0.85rem;"><input type="checkbox" data-fc="follow" checked> ${escapeHTML(tc('follow'))}</label>
                <span style="flex:1"></span>
                ${Object.keys(SERIES)
                    .map((k) => `<button type="button" data-fc="series" data-k="${k}" style="${btn}"></button>`)
                    .join('')}
            </div>
            <div data-fc="readout" style="margin-top:8px;font-size:0.82rem;overflow-x:auto;"></div>
            <canvas data-fc="chart" style="width:100%;margin-top:6px;touch-action:none;cursor:crosshair;"></canvas>
            <p data-fc="gnote" style="font-size:0.75rem;color:var(--text-secondary,#94a3b8);margin:4px 0 24px;">${escapeHTML(tc('gNote'))}</p>
        </div>`;
    document.body.appendChild(overlay);
    const $ = (name) => overlay.querySelector(`[data-fc="${name}"]`);
    const visible = () => state.flights.filter((f) => f.visible);
    const maxDuration = () => Math.max(1, ...visible().map((f) => f.aligned.durationS));

    // ---------- map ----------
    const initMap = () => {
        const L = /** @type {any} */ (window).L;
        if (!L) {
            $('map').textContent = tc('noMap');
            return;
        }
        state.map = L.map($('map'));
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 18,
            attribution: 'Esri',
        }).addTo(state.map);
        drawTracks(true);
        setTimeout(() => state.map?.invalidateSize(), 50);
    };
    const drawTracks = (fit) => {
        const L = /** @type {any} */ (window).L;
        if (!state.map) return;
        state.layers.forEach((l) => l.remove());
        state.markers.forEach((m) => m?.remove());
        state.layers = [];
        state.markers = [];
        const bounds = [];
        for (const f of state.flights) {
            if (!f.visible) {
                state.markers.push(null);
                continue;
            }
            const s = f.aligned.samples;
            const latlngs = thin(s, 2000).map((p) => [p.lat, p.lon]);
            bounds.push(...latlngs);
            state.layers.push(L.polyline(latlngs, { color: f.color, weight: 3, opacity: 0.9 }).addTo(state.map));
            state.layers.push(
                L.circleMarker(latlngs[0], { radius: 5, color: '#fff', weight: 2, fillColor: f.color, fillOpacity: 1 })
                    .bindTooltip(tc('takeoff'))
                    .addTo(state.map),
            );
            state.layers.push(
                L.circleMarker(latlngs[latlngs.length - 1], {
                    radius: 5,
                    color: f.color,
                    weight: 2,
                    fillColor: '#fff',
                    fillOpacity: 1,
                })
                    .bindTooltip(tc('landing'))
                    .addTo(state.map),
            );
            state.markers.push(
                L.circleMarker(latlngs[0], {
                    radius: 8,
                    color: '#000',
                    weight: 2,
                    fillColor: f.color,
                    fillOpacity: 1,
                }).addTo(state.map),
            );
        }
        if (fit && bounds.length) state.map.fitBounds(bounds, { padding: [20, 20] });
    };

    // ---------- legend + stats ----------
    const renderLegend = () => {
        $('legend').innerHTML = state.flights
            .map(
                (
                    f,
                    i,
                ) => `<label style="display:inline-flex;gap:6px;align-items:center;font-size:0.85rem;cursor:pointer;opacity:${f.visible ? 1 : 0.45};">
                <input type="checkbox" data-fc="vis" data-i="${i}" ${f.visible ? 'checked' : ''} aria-label="${escapeHTML(tc('toggleFlight', { name: f.label }))}">
                <span style="width:14px;height:4px;border-radius:2px;background:${f.color};display:inline-block"></span>${escapeHTML(f.label)}</label>`,
            )
            .join('');
    };
    const renderStats = () => {
        const rows = state.flights.filter((f) => f.visible);
        const best = bestRowIndexes(rows.map((f) => f.stats));
        /** @type {Array<[string, string, (v:number)=>string]>} */
        const defs = [
            ['durationS', 'rowDuration', (v) => formatElapsed(v)],
            ['distanceKm', 'rowDistance', (v) => `${fmt(v, 1)} km`],
            ['maxAlt', 'rowMaxAlt', (v) => `${fmt(v, 0)} m`],
            ['gain', 'rowGain', (v) => `${fmt(v, 0)} m`],
            ['maxVario', 'rowMaxVario', (v) => `${fmt(v, 1)} m/s`],
        ];
        $('stats').innerHTML = `<table style="border-collapse:collapse;width:100%;font-size:0.85rem;">
            <thead><tr><th></th>${rows
                .map((f) => `<th style="text-align:right;padding:4px 8px;color:${f.color}">${escapeHTML(f.label)}</th>`)
                .join('')}</tr></thead><tbody>${defs
                .map(
                    ([key, label, f]) =>
                        `<tr><td style="padding:4px 8px;color:var(--text-secondary,#94a3b8)">${escapeHTML(tc(label))}</td>${rows
                            .map(
                                (r, i) =>
                                    `<td style="text-align:right;padding:4px 8px;${best[key] === i ? 'font-weight:700;' : ''}">${Number.isFinite(r.stats?.[key]) ? f(r.stats[key]) : '—'}</td>`,
                            )
                            .join('')}</tr>`,
                )
                .join('')}</tbody></table>`;
    };

    // ---------- readout + cursor ----------
    const renderReadout = () => {
        const rows = visible()
            .map((f) => {
                const s = sampleAt(f.aligned, state.cursor);
                const cell = (k) =>
                    `<td style="text-align:right;padding:2px 6px">${s ? `${fmt(s[k], SERIES[k].digits)} ${SERIES[k].unit}` : '—'}</td>`;
                return `<tr><td style="padding:2px 6px;color:${f.color}">● ${escapeHTML(f.label)}</td>${['alt', 'speed', 'vario', 'g'].map(cell).join('')}</tr>`;
            })
            .join('');
        $('readout').innerHTML =
            `<div style="margin-bottom:2px"><strong>${escapeHTML(tc('elapsed'))} ${formatElapsed(state.cursor)}</strong></div>
            <table style="border-collapse:collapse"><thead><tr><th></th>${['alt', 'speed', 'vario', 'g']
                .map(
                    (k) =>
                        `<th style="font-weight:500;color:var(--text-secondary,#94a3b8);padding:2px 6px">${escapeHTML(tc(`series_${k}`))}</th>`,
                )
                .join('')}</tr></thead><tbody>${rows}</tbody></table>`;
    };
    const moveMarkers = () => {
        const pos = [];
        state.flights.forEach((f, i) => {
            const m = state.markers[i];
            if (!m) return;
            const s = f.visible ? sampleAt(f.aligned, state.cursor) : null;
            if (s) {
                m.setLatLng([s.lat, s.lon]);
                if (!m._map) m.addTo(state.map);
                pos.push([s.lat, s.lon]);
            } else m.remove();
        });
        if (state.playing && state.follow && pos.length && state.map) {
            const lat = pos.reduce((a, p) => a + p[0], 0) / pos.length;
            const lon = pos.reduce((a, p) => a + p[1], 0) / pos.length;
            state.map.panTo([lat, lon], { animate: false });
        }
    };

    // ---------- chart ----------
    const drawChart = () => {
        const canvas = /** @type {HTMLCanvasElement} */ ($('chart'));
        const active = Object.keys(SERIES).filter((k) => state.series.has(k));
        const cssW = canvas.clientWidth || 600;
        const cssH = PANEL_H * Math.max(1, active.length) + 24;
        const dpr = window.devicePixelRatio || 1;
        canvas.style.height = `${cssH}px`;
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.scale(dpr, dpr);
        const left = 44;
        const w = cssW - left - 8;
        const dur = maxDuration();
        const style = getComputedStyle(overlay);
        const fg = style.color || '#111';
        ctx.font = '11px sans-serif';
        active.forEach((k, idx) => {
            const top = idx * PANEL_H + 6;
            const h = PANEL_H - 14;
            const sers = visible().map((f) => ({ f, pts: thin(f.aligned.samples, Math.max(200, Math.floor(w))) }));
            let min = Infinity;
            let max = -Infinity;
            sers.forEach(({ pts }) =>
                pts.forEach((p) => {
                    if (p[k] < min) min = p[k];
                    if (p[k] > max) max = p[k];
                }),
            );
            if (!Number.isFinite(min)) return;
            if (k === 'g') {
                min = Math.min(min, 1);
                max = Math.max(max, 1.5);
            }
            if (k === 'vario') {
                min = Math.min(min, -1);
                max = Math.max(max, 1);
            }
            if (max - min < 1e-6) max = min + 1;
            const x = (tt) => left + (tt / dur) * w;
            const y = (v) => top + h - ((v - min) / (max - min)) * h;
            ctx.strokeStyle = 'rgba(128,128,128,0.35)';
            ctx.fillStyle = fg;
            ctx.lineWidth = 1;
            ctx.strokeRect(left, top, w, h);
            ctx.textAlign = 'right';
            ctx.fillText(fmt(max, SERIES[k].digits), left - 4, top + 9);
            ctx.fillText(fmt(min, SERIES[k].digits), left - 4, top + h);
            ctx.textAlign = 'left';
            ctx.fillText(`${tc(`series_${k}`)} (${SERIES[k].unit})`, left + 4, top + 11);
            if (k === 'vario' && min < 0 && max > 0) {
                ctx.beginPath();
                ctx.moveTo(left, y(0));
                ctx.lineTo(left + w, y(0));
                ctx.stroke();
            }
            sers.forEach(({ f, pts }) => {
                ctx.strokeStyle = f.color;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                pts.forEach((p, i) => (i ? ctx.lineTo(x(p.t), y(p[k])) : ctx.moveTo(x(p.t), y(p[k]))));
                ctx.stroke();
            });
            const cx = x(Math.min(state.cursor, dur));
            ctx.strokeStyle = fg;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(cx, top);
            ctx.lineTo(cx, top + h);
            ctx.stroke();
        });
        // Time axis
        ctx.fillStyle = fg;
        ctx.textAlign = 'center';
        const baseY = active.length * PANEL_H + 14;
        const ticks = Math.min(6, Math.max(2, Math.floor(w / 80)));
        for (let i = 0; i <= ticks; i++) {
            const tt = (dur / ticks) * i;
            ctx.textAlign = i === ticks ? 'right' : 'center';
            ctx.fillText(formatElapsed(tt), left + (tt / dur) * w, baseY);
        }
        /** @type {any} */ (canvas)._geom = { left, w, dur };
    };

    const refresh = () => {
        renderReadout();
        moveMarkers();
        drawChart();
    };
    const renderControls = () => {
        $('play').textContent = state.playing ? `❚❚ ${tc('pause')}` : `▶ ${tc('play')}`;
        overlay.querySelectorAll('[data-fc="series"]').forEach((b) => {
            const k = b.getAttribute('data-k');
            b.textContent = tc(`series_${k}`);
            b.setAttribute('aria-pressed', String(state.series.has(k)));
            /** @type {HTMLElement} */ (b).style.background = state.series.has(k)
                ? 'var(--accent-orange,#f97316)'
                : 'transparent';
            /** @type {HTMLElement} */ (b).style.color = state.series.has(k) ? '#fff' : 'inherit';
        });
        /** @type {HTMLElement} */ ($('gnote')).style.display = state.series.has('g') ? '' : 'none';
    };

    // ---------- replay ----------
    const tick = (now) => {
        if (!state.playing) return;
        const dt = (now - state.last) / 1000;
        state.last = now;
        state.cursor += dt * state.speed;
        const end = maxDuration();
        if (state.cursor >= end) {
            state.cursor = end;
            stop();
        }
        refresh();
        if (state.playing) state.raf = requestAnimationFrame(tick);
    };
    const play = () => {
        if (state.cursor >= maxDuration()) state.cursor = 0;
        state.playing = true;
        state.last = performance.now();
        state.raf = requestAnimationFrame(tick);
        renderControls();
    };
    const stop = () => {
        state.playing = false;
        cancelAnimationFrame(state.raf);
        renderControls();
    };

    // ---------- events ----------
    const close = () => {
        stop();
        document.removeEventListener('keydown', onKey);
        window.removeEventListener('resize', drawChart);
        state.map?.remove();
        overlay.remove();
    };
    const onKey = (e) => {
        if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', drawChart);
    overlay.addEventListener('click', (e) => {
        const el = /** @type {HTMLElement} */ (e.target).closest('[data-fc]');
        if (!el) return;
        const what = el.getAttribute('data-fc');
        if (what === 'close') close();
        else if (what === 'play') (state.playing ? stop : play)();
        else if (what === 'stop') {
            stop();
            state.cursor = 0;
            refresh();
        } else if (what === 'series') {
            const k = el.getAttribute('data-k');
            if (state.series.has(k) && state.series.size > 1) state.series.delete(k);
            else state.series.add(k);
            renderControls();
            drawChart();
        }
    });
    overlay.addEventListener('change', (e) => {
        const el = /** @type {HTMLInputElement} */ (e.target);
        const what = el.getAttribute('data-fc');
        if (what === 'speed') state.speed = Number(el.value) || 5;
        else if (what === 'follow') state.follow = el.checked;
        else if (what === 'vis') {
            const i = Number(el.getAttribute('data-i'));
            if (!el.checked && visible().length <= 1) {
                el.checked = true;
                return;
            }
            state.flights[i].visible = el.checked;
            renderLegend();
            renderStats();
            drawTracks(true);
            state.cursor = Math.min(state.cursor, maxDuration());
            refresh();
        }
    });
    const canvas = /** @type {HTMLCanvasElement} */ ($('chart'));
    const seek = (e) => {
        const g = /** @type {any} */ (canvas)._geom;
        if (!g) return;
        const x = e.clientX - canvas.getBoundingClientRect().left;
        state.cursor = Math.max(0, Math.min(g.dur, ((x - g.left) / g.w) * g.dur));
        refresh();
    };
    canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture?.(e.pointerId);
        seek(e);
    });
    canvas.addEventListener('pointermove', (e) => {
        seek(e);
    });

    renderLegend();
    renderStats();
    renderControls();
    initMap();
    refresh();
    return { close, overlay };
}
