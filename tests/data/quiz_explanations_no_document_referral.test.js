// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import QuizService from '../../js/services/quiz_service.js';

// Une explication donne la raison d'un choix, pas la référence du document qui la contient : « la page
// demande… », « le manuel du BPC demande… », « cité dans le livret du cycle 2 » renvoient l'élève à un
// texte qu'il n'a pas sous les yeux au lieu de lui dire le fait (relectures de novembre 2026, PR 390 à
// 395). Le bouton COURS sert à ouvrir la page. Les codes H, R et X (delta) sont exclus du quiz parapente.
const explanations = QuizService.parseExplicationsCSV(readFileSync('js/data/qcm_ffvl_explanations.csv', 'utf8'));

const DOCUMENT_REFERRALS = [
    /\b(la|cette) page (demande|recommand|indique|précise|dit|cite|rappelle|conseille|décrit)/i,
    /\bl'exemple donné\b/i,
    /\best annoncée? pour\b/i,
    /\bcitée?s? (dans|parmi|pour|comme|avec)\b/i,
    /\bd'après le dossier\b/i,
    /\ble manuel du BPC\b/i,
    /\bdans le livret du cycle\b/i,
    /\b(la|cette) fiche (signalétique )?(indique|précise|demande)/i,
    /\ble dossier (fédéral |Tracté )?(recommande|précise|indique|demande)\b/i,
    /\bpoints non acquis\b/i,
    /\bprobabilité dite\b/i,
];

describe('quiz explanations give the fact, not a document reference', () => {
    it('no paragliding explanation refers the learner to a document', () => {
        const offending = Object.entries(explanations)
            .filter(([code]) => !/^[HRX]/.test(code))
            .flatMap(([code, text]) =>
                DOCUMENT_REFERRALS.filter((re) => re.test(String(text))).map((re) => `${code}: ${re}`),
            );
        expect(offending).toEqual([]);
    });
});
