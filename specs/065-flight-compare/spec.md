# Feature Specification: Compare Several Flights at the Same Site

**Feature Branch**: `feat/065-flight-compare`

**Created**: 2026-11-29

**Status**: Draft

**Input**: Owner: « Je voudrais pouvoir comparer deux ou plusieurs vols sur le même site, principalement sur la trace. J'aimerais également ce genre d'affichage » (reference: a Syride flight page: map with the GPS track, stats header, profile chart with toggleable series, replay, cursor readout). Owner then gave carte blanche on the open scope questions; the defaults below are the recommended options.

## Context

The logbook keeps, for each imported flight, its IGC trace (on the device, or in the pilot's account). The existing trace view (3D) shows one flight at a time. A pilot who flies the same site often cannot see how two flights differ: where they climbed, which line they took, how they ended up. This feature adds a comparison screen, centred on the GPS track.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Overlay the tracks of several flights (Priority: P1)

In the logbook, each flight that has a trace shows a check box. Ticking one flight limits the other check boxes to flights of the same site (the others are greyed out with an explanation). From two ticked flights, a bar « Comparer (N) » appears. Tapping it opens the comparison screen: a 2D map with every track drawn in its own colour, take-off and landing markers, and a legend (date, glider, colour) where a flight can be hidden or shown.

**Why this priority**: it is the owner's main request ("principalement sur la trace").

**Independent Test**: tick two flights of the same site: « Comparer (2) » appears; open it: two coloured tracks and a two-line legend are shown, and the map is framed on both tracks.

**Acceptance Scenarios**:

1. **Given** a logbook with flights of two sites, **When** the pilot ticks a flight of site A, **Then** flights of site B cannot be ticked (greyed, with a short reason) and flights of site A can.
2. **Given** one ticked flight, **When** viewing the bar, **Then** it invites to tick another flight and does not open the comparison.
3. **Given** two or more ticked flights of one site, **When** the pilot taps « Comparer », **Then** the screen shows one track per flight, each colour matching its legend line.
4. **Given** the legend, **When** the pilot unticks a flight there, **Then** its track, curves and table column are hidden; at least one flight always stays visible.
5. **Given** a flight whose trace is only in the account and cannot be downloaded (offline), **When** comparing, **Then** that flight is left out with a message naming it, and the others are compared.

### User Story 2 - Read the profile of the flights (Priority: P2)

Under the map, a profile panel shows one curve per flight for the selected series: altitude, speed, vario, g-force (toggle buttons, altitude on by default). The horizontal axis is time since take-off (flights are aligned at take-off), in minutes:seconds. Moving the pointer or finger along the chart moves a cursor; a readout shows, for each flight, elapsed time, altitude, speed, vario and g-force at that moment, and a marker follows on the map for each flight.

**Why this priority**: it is the Syride-like display the owner asked for.

**Independent Test**: toggle « Vario »: each flight draws a vario curve; move the cursor to 05:00: the readout lists each flight's values at 05:00 and each map marker sits at that point of its track.

**Acceptance Scenarios**:

1. **Given** the profile, **When** the pilot toggles a series, **Then** only the toggled series are drawn, with a scale per series.
2. **Given** the cursor at a time beyond the end of a shorter flight, **Then** that flight shows « — » in the readout and no marker.
3. **Given** a trace without g data (g is derived from the track, not recorded), **Then** the g series is computed from the track like the other series and labelled as an estimate.

### User Story 3 - Replay the flights together (Priority: P3)

A play button starts a replay of all flights at the same time since take-off, at ×1, ×5 or ×10 (default ×5), with stop and a progress cursor. A « Suivre » toggle keeps the map centred on the pilots' centroid while replaying; the readout follows the replay time.

**Independent Test**: play at ×5: the markers of all flights advance together and the cursor moves; stop freezes everything.

**Acceptance Scenarios**:

1. **Given** the replay, **When** it reaches the end of the longest flight, **Then** it stops.
2. **Given** « Suivre » on, **When** replaying, **Then** the map stays centred on the visible markers; off, the map does not move.

### User Story 4 - Compare key numbers (Priority: P2)

A table next to the legend lists, per flight: duration, distance, maximum altitude, altitude gain, maximum vario, and the best value of each row is highlighted.

**Acceptance Scenarios**:

1. **Given** two flights, **When** the screen opens, **Then** the table shows one column per flight with the five values, computed from the flight between take-off and landing.
2. **Given** a value that is not available, **Then** « — » is shown, never 0.

### Edge Cases

- Fewer than two flights with a usable trace after loading: the screen explains why and offers to go back.
- Flights with several sites sharing a name (different `siteId`): grouped by `siteId` when present, otherwise by normalised name (case, accents, spaces ignored).
- Very long traces: curves and tracks are thinned to keep the screen fluid, without changing the table values.
- More than 6 flights: the 7th and later are refused with a message (colours stay distinguishable).
- Trace with timestamps going backwards or gaps: ignored points, never a crash.
- Time since take-off uses the detected take-off and landing of each flight (PR 396), so ground time before take-off and after landing is not drawn.
- The screen works offline for traces already on the device.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: Each logbook flight with a trace MUST have a check box; flights without trace have none.
- **FR-002**: Ticking a flight MUST restrict ticking to flights of the same site (same `siteId`, else same normalised site name); others stay unticked and greyed with a reason.
- **FR-003**: A « Comparer (N) » bar MUST appear from 2 ticked flights, and allow clearing the selection; maximum 6 flights.
- **FR-004**: The comparison screen MUST draw every flight's track on a 2D map, one colour each, with take-off and landing markers, framed on all tracks, and a legend with date, glider and a show/hide toggle.
- **FR-005**: The profile MUST offer toggleable series: altitude, speed, vario, g-force, one curve per flight, on a time-since-take-off axis.
- **FR-006**: A cursor on the profile MUST show a readout (elapsed time, altitude, speed, vario, g-force) for each flight and move a marker per flight on the map; the cursor and the replay position are the same.
- **FR-007**: The replay MUST support play/stop, ×1/×5/×10 and a « Suivre » toggle, and stop at the end of the longest flight.
- **FR-008**: A table MUST show duration, distance, maximum altitude, gain and maximum vario per flight, highlighting the best of each row; unavailable values show « — ».
- **FR-009**: Computation (resampling by time since take-off, speed, vario, g) MUST be pure functions covered by unit tests, independent of the DOM.
- **FR-010**: Flights without a usable trace MUST be left out with an explicit message; the rest is compared.
- **FR-011**: All strings MUST live in the French catalogues; no data leaves the device (traces are read through the existing trace access).
- **FR-012**: The screen MUST be usable on a phone (single column, chart touch-draggable).

### Key Entities

- **Selection**: ordered list of flight ids, all of one site key.
- **Aligned trace**: per flight, samples at elapsed seconds since take-off: position, altitude, speed (km/h), vario (m/s), g.
- **Comparison row**: label, date, glider, colour and the five stats.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: A pilot opens a comparison of 2 flights in at most 3 taps from the logbook list.
- **SC-002**: For a test pair of traces, the table values match a hand computation exactly (duration, distance, max altitude, gain, max vario).
- **SC-003**: Readout values at a given elapsed time match the aligned traces for 100 % of tested instants, and show « — » beyond a flight's end.
- **SC-004**: The comparison of 4 flights of 2 hours renders and responds to the cursor without visible lag on a mid-range phone.
- **SC-005**: Ticking a flight of another site is impossible in 100 % of cases.

## User Manual Impact _(mandatory)_

- **Sections checked**: « Le Carnet de Vol (Logbook) & Traces 3D » in the manual and the Carnet paragraph of the in-app help (`js/i18n/fr_html.js`).
- **Updates required**: add a paragraph « Comparer des vols » (tick, compare bar, tracks, profile, replay, table) in the logbook section.
- **Outdated content found nearby**: to check during implementation.
- **Discord guide (`#guide-utilisation`)**: one sentence in the logbook card, measured against the 1,024-character field limit.

## Release Announcement _(mandatory)_

- **Availability**: All users with at least two flights with a trace at the same site.
- **Discord notice (French, for pilots)**: « Nouveau dans le Carnet : cochez deux vols (ou plus) du même site et touchez « Comparer » pour superposer leurs traces sur une carte, lire leurs profils (altitude, vitesse, vario, g), les rejouer ensemble et comparer durée, distance, plafond, gain et vario max. »

## Assumptions

- Same site = same `siteId`, otherwise same normalised site name; no proximity rule.
- Replay and profile are synchronised by time since take-off, not by distance.
- 2D map reuses the map library already in the app; the existing 3D view is unchanged.
- g-force is estimated from the track (horizontal turn rate and vertical acceleration), since IGC rarely records it; it is labelled as an estimate.
- No new data is stored or synced.
