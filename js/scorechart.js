// Pontszámok időrendben, a 60%-os sikerhatárral (levélírás és szóbeli eredményei).
import { esc } from './ui.js';

// points: [{ pct, pass, title }], a legrégebbitől a legújabbig
export function scoreChart(points) {
    if (points.length < 2) return '<div class="small text-muted mb-2">A grafikonhoz legalább két eredmény kell. Gyakorolj még egyet! 🙂</div>';
    const W = 640, H = 200, P = 28, n = points.length;
    const x = i => P + (W - 2 * P) * i / (n - 1), y = v => H - P - (H - 2 * P) * v / 100;
    return `<svg viewBox="0 0 ${W} ${H}" class="w-100" style="max-height:240px" role="img" aria-label="Pontszámok időrendben">
        ${[0, 20, 40, 60, 80, 100].map(v => `<line x1="${P}" x2="${W - P}" y1="${y(v)}" y2="${y(v)}" stroke="${v === 60 ? '#2b8a3e' : '#e9ecef'}" stroke-dasharray="${v === 60 ? '5 4' : ''}"/><text x="4" y="${y(v) + 4}" font-size="10" fill="#868e96">${v}%</text>`).join('')}
        <text x="${W - P}" y="${y(60) - 4}" font-size="10" fill="#2b8a3e" text-anchor="end">sikerhatár</text>
        <polyline points="${points.map((p, i) => `${x(i).toFixed(1)},${y(p.pct).toFixed(1)}`).join(' ')}" fill="none" stroke="#c92a2a" stroke-width="2.5"/>
        ${points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.pct)}" r="4.5" fill="${p.pass ? '#2b8a3e' : '#c92a2a'}"><title>${esc(p.title)}</title></circle>`).join('')}
    </svg>`;
}
