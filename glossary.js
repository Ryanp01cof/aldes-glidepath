/* Plain-English definitions: the first time a deal term appears in a section,
   it gets a dotted underline. Tap or hover to see what it means. */
(() => {
  const G = [
    ['private treaty', 'A normal sale: you agree a price with one buyer, without an auction.'],
    ['due diligence', 'The checks a buyer, and their bank, do on your business before they pay.'],
    ['data room', 'One organised, private folder with every document a buyer needs.'],
    ['mandate', 'The agreement that lets Aldes sell your business for you.'],
    ['normalised earnings', 'Your real profit, after taking out personal and once-off costs.'],
    ['add-backs?', 'Personal or once-off costs added back to show the business’s real profit.'],
    ['bankable', 'Strong enough for a bank to lend on.'],
    ['credit-approve', 'When a bank agrees to lend the money.'],
    ['memorandum', 'A clear write-up of the business for serious buyers.'],
    ['teaser', 'A one-page summary that interests buyers without naming you.'],
    ['goodwill', 'The value of a business above its equipment and stock: its name, customers and profit.'],
    ['going concern', 'A business sold as a working, trading business, not just its assets.'],
    ['reserve', 'The lowest price you will accept at auction.'],
    ['NDA', 'A confidentiality agreement a buyer signs before seeing your details.'],
    ['walk-away', 'The lowest price you would accept before saying no.'],
    ['FICA', 'South Africa’s identity and anti-money-laundering checks.'],
    ['cession', 'Transferring a lease or contract to the new owner.'],
    ['EBIT', 'Profit before interest and tax.'],
    ['strategic buyers?', 'A company that would gain extra value from owning your business, such as a competitor or supplier.'],
    ['working capital', 'The cash tied up in stock and money owed to you, less what you owe suppliers.'],
    ['net debt', 'What the business owes, less the cash it holds.'],
    ['letter of intent', 'A written offer setting out the main terms before the final contract.'],
    ['valuation corridor', 'A price range: what to ask, what to aim for and your bottom line.'],
  ];
  const re = new RegExp('\\b(' + G.map(g => g[0]).join('|') + ')\\b', 'i');
  const defOf = w => { const lw = w.toLowerCase(); const hit = G.find(g => new RegExp('^' + g[0] + '$', 'i').test(lw)); return hit && hit[1]; };
  const SKIP = 'script,style,button,a,nav,header,h1,h2,h3,h4,summary,details>summary,label,legend,select,input,textarea,th,.term,.gb-panel,.gb-launch,.gb-nudge,[role=tab],code,small,.tool b';

  const css = `.term{all:unset;cursor:help;border-bottom:1.5px dotted currentColor;position:relative;display:inline}
  .term:focus-visible{outline:2px solid #FEC127;outline-offset:2px;border-radius:2px}
  .term-tip{position:absolute;z-index:1100;max-width:260px;background:#0E1F3D;color:#fff;font:14px/1.45 Inter,system-ui,sans-serif;padding:10px 12px;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.3);pointer-events:none}
  .term-tip b{display:block;color:#FEC127;font:700 12px Montserrat,system-ui,sans-serif;text-transform:capitalize;margin-bottom:2px}
  @media print{.term{border:0}.term-tip{display:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const tip = document.createElement('div'); tip.className = 'term-tip'; tip.id = 'term-tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true; document.body.appendChild(tip);
  let openFor = null, openedAt = 0;
  const show = b => {
    tip.innerHTML = `<b>${b.textContent}</b>${b.dataset.def}`; tip.hidden = false; if (openFor !== b) openedAt = Date.now(); openFor = b; b.setAttribute('aria-expanded', 'true'); b.setAttribute('aria-describedby', 'term-tip');
    const r = b.getBoundingClientRect(), w = Math.min(260, innerWidth - 24);
    tip.style.maxWidth = w + 'px';
    let x = r.left + scrollX + r.width / 2 - tip.offsetWidth / 2; x = Math.max(12 + scrollX, Math.min(x, scrollX + innerWidth - tip.offsetWidth - 12));
    let y = r.top + scrollY - tip.offsetHeight - 8; if (r.top - tip.offsetHeight - 8 < 0) y = r.bottom + scrollY + 8;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  };
  const hide = () => { if (openFor) { openFor.setAttribute('aria-expanded', 'false'); openFor.removeAttribute('aria-describedby'); } tip.hidden = true; openFor = null; };

  const wrap = scope => {
    const seen = new Set([...scope.querySelectorAll('.term')].map(t => t.textContent.toLowerCase()));
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, { acceptNode: n => (!n.nodeValue.trim() || n.parentElement.closest(SKIP) || /flex|grid/.test(getComputedStyle(n.parentElement).display)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const m = node.nodeValue.match(re); if (!m) continue;
      const key = m[1].toLowerCase().replace(/s$/, ''); if (seen.has(key) || seen.has(m[1].toLowerCase())) continue;
      const def = defOf(m[1]); if (!def) continue;
      seen.add(key);
      const after = node.splitText(m.index); after.nodeValue = after.nodeValue.slice(m[1].length);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'term'; b.textContent = m[1]; b.dataset.def = def; b.setAttribute('aria-expanded', 'false');
      b.setAttribute('aria-label', `${m[1]}: what this means`);
      node.parentNode.insertBefore(b, after);
    }
  };
  const scopes = () => document.querySelectorAll('main section, body > section, article section, article, .stage, .qpane, #plan, .yp-card');
  const run = () => scopes().forEach(wrap);

  document.addEventListener('click', e => { const b = e.target.closest('.term'); if (b) { e.preventDefault(); (openFor === b && Date.now() - openedAt > 400) ? hide() : show(b); } else hide(); });
  document.addEventListener('mouseover', e => { const b = e.target.closest('.term'); if (b && matchMedia('(hover:hover)').matches) show(b); });
  document.addEventListener('mouseout', e => { if (e.target.closest('.term') && matchMedia('(hover:hover)').matches) hide(); });
  document.addEventListener('focusin', e => { const b = e.target.closest('.term'); if (b) show(b); });
  document.addEventListener('focusout', e => { if (e.target.closest('.term')) hide(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  addEventListener('scroll', () => { if (openFor) hide(); }, { passive: true });

  let t; const mo = new MutationObserver(ms => { if (ms.every(m => m.target === tip || tip.contains(m.target))) return; clearTimeout(t); t = setTimeout(() => { mo.disconnect(); run(); observe(); }, 60); });
  const observe = () => mo.observe(document.body, { childList: true, subtree: true });
  const start = () => { run(); observe(); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
