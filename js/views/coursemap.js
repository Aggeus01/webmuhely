// A nyelvtan tanfolyam terkepe: szintenkent egy sziget, a lepesek allomasok az uton. Csak rajzol; az allapotot a course.js adja.
import { esc } from '../ui.js';

const ISLES = {
    A1: ['Az alapok szigete', '#b9d98c', '#8dbb5f'],
    A2: ['A történetek szigete', '#94cfae', '#5fa983'],
    B1: ['A világítótorony szigete', '#f2d27c', '#d3a842'],
    B2: ['A nagyváros szigete', '#efb096', '#cc7f60'],
    C1: ['A csúcs', '#e9eef4', '#b3c0ce'],
};
// rovid nevek, hogy az allomasok alatt kiferjenek
const SHORT = {
    be: 'A „to be” ige', this: 'this, that, my, your', someany: 'some, any, much, many', linking: 'Kötőszavak', future: 'Jövő idő',
    cond1: 'Feltételes 0, 1, 2', cond2: 'Feltételes 3 és vegyes', modals: 'Valószínűség: must be', future2: 'Folyamatos és befejezett jövő',
    order: 'Szórend összefoglaló', all: 'Nagy összefoglaló',
};
const ICONS = {
    done: '<path d="M5 13l5 5L20 7"/>', now: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', due: '<path d="M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
};
const Ico = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
const WORD = { done: 'kész', due: 'ismétlés esedékes', now: 'itt tartasz', lock: 'zárva', part: 'elkezdve', open: 'nyitva' };
const hill=(x,y,w,h,c)=>`<path d="M${x-w} ${y}Q${x-w*.35} ${y-h*1.9} ${x+w*.1} ${y-h*.75}T${x+w} ${y}Z" fill="${c}"/>`;
const palm=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0Q2-28-1-52L5-52Q9-26 5 0Z" fill="#8a5f3c"/><g fill="#3e8a4c"><path d="M2-52Q-20-70-36-50Q-16-58 2-52"/><path d="M2-52Q24-72 40-50Q20-58 2-52"/><path d="M2-52Q-14-46-24-28Q-4-38 2-52"/><path d="M2-52Q20-46 28-28Q8-38 2-52"/><path d="M2-52Q0-74 14-80Q14-62 2-52"/></g></g>`;
const house=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 0V-26H34V0Z" fill="#fff8ea"/><path d="M24 0V-26H34V0Z" fill="#e2d3b7"/><path d="M-5-24L17-44L39-24Z" fill="${c}"/><path d="M9 0V-14H18V0Z" fill="#6b4b36"/></g>`;
// szigetenkent egy kis kep: palmak, falu, vilagitotorony, varos, csucs
const ART = [
x=>palm(x,0,1.1)+palm(x+46,8,.8)+palm(x-50,10,.7),
x=>hill(x+10,4,95,28,'#76ba93')+house(x-62,4,'#c8503f')+house(x-14,8,'#3f6f9f')+house(x+34,3,'#c8503f'),
x=>`<path d="M${x-70} 8Q${x-50}-14 ${x}-14T${x+70} 8Z" fill="#b98f3b"/><path d="M${x-14}-12L${x-9}-84H${x+9}L${x+14}-12Z" fill="#fff"/><path d="M${x-12.6}-32L${x-11.2}-52H${x+11.2}L${x+12.6}-32ZM${x-10}-70L${x-9}-84H${x+9}L${x+10}-70Z" fill="#d62f36"/><path d="M${x+9}-94L${x+95}-112V-74Z" fill="#fff3b8" opacity=".75"/><path d="M${x-9}-84V-99H${x+9}V-84Z" fill="#ffd457"/><path d="M${x-13}-99L${x}-112L${x+13}-99Z" fill="#343a40"/>`,
x=>[[-80,46,'#8a4f3e'],[-48,78,'#a86450'],[-14,60,'#7c4637'],[18,98,'#b87560'],[54,54,'#8a4f3e']].map(([d,h,c])=>`<path d="M${x+d} 6V${-h}H${x+d+28}V6Z" fill="${c}"/>`+Array.from({length:Math.floor(h/16)},(_,k)=>`<path d="M${x+d+6} ${-h+9+k*16}h5v7h-5zM${x+d+17} ${-h+9+k*16}h5v7h-5z" fill="#ffe08a"/>`).join('')).join(''),
x=>`<path d="M${x-95} 6L${x-30}-74L${x-4}-42L${x+26}-100L${x+100} 6Z" fill="#7f93a8"/><path d="M${x+26}-100L${x+100} 6H${x+40}L${x+34}-50Z" fill="#667a90"/><path d="M${x+26}-100L${x+6}-62L${x+20}-70L${x+30}-58L${x+40}-70L${x+50}-64ZM${x-30}-74L${x-48}-52L${x-34}-58L${x-24}-50L${x-13}-54Z" fill="#fff"/><path d="M${x+26}-100V-128" stroke="#343a40" stroke-width="3"/><path d="M${x+27}-128L${x+52}-119L${x+27}-110Z" fill="#d62f36"/>`];
const boat=(x,y,k)=>`<path d="M${x-150} ${y+20}q75 16 150 0t150 0" fill="none" stroke="#d5edf3" stroke-width="3" stroke-dasharray="3 11" stroke-linecap="round"/><g transform="translate(${x} ${y})"><g class="ship"><path d="M-34 0H34L24 17H-24Z" fill="${['#d62f36','#343a40','#d62f36','#343a40'][k]}"/><path d="M-2-2V-46H2V-2Z" fill="#5a3a28"/><path d="M5-44Q34-26 28-5H5Z" fill="#fff"/><path d="M-5-38Q-26-20-24-5H-5Z" fill="#e6ecf0"/></g></g>`;
const blob=(x,y,w,h)=>{const r=[],n=26;for(let i=0;i<n;i++){const t=i/n*2*Math.PI,q=v=>Math.sign(v)*Math.abs(v)**.42,k=1+.022*Math.sin(i*2.3)+.014*Math.sin(i*5.1);r.push([x+w/2+q(Math.cos(t))*w/2*k,y+h/2+q(Math.sin(t))*h/2*(1+(k-1)*.9)])}return smooth(r,1)};
function smooth(p,closed,to=1e9){const g=i=>closed?p[(i+p.length)%p.length]:p[Math.max(0,Math.min(p.length-1,i))];let d=`M${p[0]}`;for(let i=0;i<Math.min(to,p.length-(closed?0:1));i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c[0]} ${c[1]}`}return d+(closed?'Z':'')}

// box: ide rajzol; levels: ['A1', …]; steps: [{ id, title, level, state: done|due|now|part|open|lock, pct }]
export function drawCourseMap(box, levels, steps) {
    const W = box.clientWidth, C = W > 860 ? 4 : W > 600 ? 3 : 2, RH = 138;
    let y = 10, land = '', html = '', roads = '', ships = '';
    levels.forEach((l, k) => {
        const [name, c1, c2] = ISLES[l], ls = steps.filter(s => s.level === l);
        const rows = Math.ceil(ls.length / C), h = 172 + rows * RH, m = W * 0.025, pts = [];
        land += `<path d="${blob(m - 6, y - 8, W - 2 * m + 12, h + 20)}" fill="#5fb0c4" opacity=".55"/><path d="${blob(m, y + 10, W - 2 * m, h)}" fill="${c2}"/><path d="${blob(m, y, W - 2 * m, h)}" fill="#f6e7bd"/><path d="${blob(m + 11, y + 10, W - 2 * m - 22, h - 22)}" fill="${c1}"/>
            <g transform="translate(${W < 600 ? W * 0.74 : 0} ${y + (W < 600 ? 134 : 128)}) scale(${W < 600 ? 0.72 : 1})">${ART[k](W < 600 ? 0 : W * 0.76)}</g>`;
        html += `<div class="lp-isle" id="lp_isle_${l}" style="top:${y}px"><h3>${l}<small>${name}<br>${ls.filter(s => s.pct >= 100 || s.state === 'due').length} / ${ls.length} kész</small></h3></div>`;
        ls.forEach((s, j) => {
            const r = Math.floor(j / C), i = j % C, q = r % 2 ? C - 1 - i : i;
            const px = W * (C === 2 ? [0.27, 0.73][q] : 0.5 + (q - (C - 1) / 2) * (C === 4 ? 0.215 : 0.29)), py = y + 196 + r * RH + (i % 2 ? 14 : -6);
            pts.push([px, py]);
            const face = ICONS[s.state] ? Ico(s.state) : `<b>${s.state === 'part' ? s.pct + '%' : steps.indexOf(s) + 1}</b>`, t = SHORT[s.id] || s.title;
            html += `<button type="button" class="lp-stn ${s.state}" data-step="${s.id}" aria-label="${esc(t)}: ${WORD[s.state]}" style="left:${px}px;top:${py}px"><span class="c">${face}</span><span class="t" style="--c:${c1}">${esc(t)}</span></button>`;
        });
        const P = (d) => `<path d="${d}" fill="none" stroke-linecap="round" `;
        roads += P(smooth(pts)) + 'stroke="#fff" stroke-width="15" opacity=".9"/>' + P(smooth(pts)) + 'stroke="#a48b5e" stroke-width="3" stroke-dasharray="3 12"/>';
        // zold ut az elso meg nem kesz allomasig
        const ready = ls.findIndex(s => s.pct < 100 && s.state !== 'due');
        const n = ready < 0 ? ls.length : ready;
        if (n) roads += P(smooth(pts, 0, n)) + 'stroke="#237a35" stroke-width="7"/>';
        y += h + (k < levels.length - 1 ? 112 : 30);
        if (k < levels.length - 1) ships += boat(W * (k % 2 ? 0.38 : 0.6), y - 50, k);
    });
    const wave = Array.from({ length: Math.floor(y / 90) }, (_, i) => `<path d="M${(i * 337) % W} ${i * 90 + 30}q8-8 16 0t16 0" fill="none" stroke="#6bb6c9" stroke-width="3" stroke-linecap="round"/>`).join('');
    box.style.height = y + 'px';
    box.innerHTML = `<svg class="lp-map-svg" aria-hidden="true">${wave}${land}${roads}${ships}</svg>${html}`;
}
