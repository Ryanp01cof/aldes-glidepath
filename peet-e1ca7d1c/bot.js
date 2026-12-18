/* Aldes × Glidepath guide: Peet and Ryan walk a visitor to the right next step.
   No data leaves the page unless the visitor chooses to email or book.
   To switch on live chat later, set LIVE_CHAT to a function that opens your chat widget. */
(() => {
  const LIVE_CHAT = null; // e.g. () => window.Tawk_API && Tawk_API.maximize()
  const base = (document.currentScript && document.currentScript.src || '').replace(/bot\.js.*$/, '');
  const IMG = { P: base + 'img/peet.png', R: base + 'img/ryan.webp' };
  const NAME = { P: 'Peet · Aldes', R: 'Ryan · Glidepath' };
  const MAIL = 'peetb@aldes.co.za,ryan@glidepathgrowth.com';
  const CAL = 'https://calendly.com/ryanpieters-za';
  const WHATSAPP = '27762707844'; // Peet's mobile, already public on the site. Set to '' to hide the WhatsApp button.
  const page = location.pathname.includes('buy-a-business') ? 'buy' : location.pathname.includes('sell-your-business') ? 'sell' : 'home';
  const root = base; // site root for links

  // ---------- conversation ----------
  // Each node: says: [[who, text], ...], options: [[label, next]] or end: {...}
  const N = {
    start: { says: [['P', 'Hi, I’m Peet from Aldes.'], ['R', 'And I’m Ryan from Glidepath. We sell businesses together: Aldes brings the buyers, Glidepath brings the numbers.'], ['P', 'What brings you here today?']],
      options: [['I want to sell my business', 'sell'], ['I want to buy a business', 'buy'], ['I’m not ready to sell yet', 'notyet'], ['I advise a business owner', 'adv'], ['I just have a question', 'faq']] },

    // SELL
    sell: { says: [['P', 'Good. Every sale starts with timing. When are you thinking of selling?']],
      options: [['In the next 6 months', 'sell_soon'], ['In 6 to 18 months', 'sell_mid'], ['Later, or just exploring', 'notyet']] },
    sell_soon: { tag: 'Timing: within 6 months', says: [['R', 'Then we move straight to what a buyer will test first.'], ['P', 'What matters most to you in this sale?']],
      options: [['The best possible price', 'sell_price'], ['Keeping it quiet', 'sell_quiet'], ['A buyer who can actually pay', 'sell_fund'], ['Selling at auction, on a date', 'sell_auction']] },
    sell_mid: { tag: 'Timing: 6 to 18 months', says: [['R', 'That’s a good window. There’s time to close the gaps a buyer would use to cut your price.'], ['P', 'What matters most to you?']],
      options: [['The best possible price', 'sell_price'], ['Keeping it quiet', 'sell_quiet'], ['A buyer who can actually pay', 'sell_fund'], ['Selling at auction, on a date', 'sell_auction']] },
    sell_price: { tag: 'Priority: best price', says: [['P', 'Price comes from competition and from proof. Aldes puts your business in front of serious buyers.'], ['R', 'And Glidepath makes the profit provable: one set of numbers, with proof for every personal or once-off cost. A buyer pays for what they can check.'], ['P', 'Where are you with your numbers?']],
      options: [['Clean, and my accountant would sign them', 'end_valuation'], ['Messy, or the profit is hard to show', 'end_numbers'], ['Not sure', 'end_check']] },
    sell_quiet: { tag: 'Priority: confidentiality', says: [['P', 'That’s how Aldes works by default. Buyers are vetted and sign an NDA before they learn your name. No boards, no mass exposure.'], ['R', 'Behind the scenes, Glidepath builds one tidy, private folder of documents, so you answer questions once, not ten times.']],
      options: [['Good. What’s the first step?', 'end_valuation'], ['How will staff find out?', 'faq_staff']] },
    sell_fund: { tag: 'Priority: a funded buyer', says: [['R', 'Most sales that fail, fail at the bank. Banks lend on proven cash flow, not on a business’s name.'], ['R', 'Glidepath builds a pack of numbers the buyer’s bank can approve a loan on.'], ['P', 'And Aldes checks proof of funds on its premium buyers before they meet you.']],
      options: [['Let’s get the price right first', 'end_valuation'], ['Tell me about the bank pack', 'end_numbers']] },
    sell_auction: { tag: 'Priority: auction', says: [['P', 'Aldes Auctions runs a focused campaign of about six weeks from instruction to auction day. Buyers compete on the day, and the highest bid is confirmed.'], ['R', 'Glidepath builds the pack bidders read, so they bid with confidence instead of knocking the price down for risk.'], ['P', 'An auction suits some sales better than others. Want to see which route fits yours?']],
      options: [['Yes, compare the routes', 'end_route'], ['I’m sure. What’s next?', 'end_valuation']] },

    // NOT YET
    notyet: { tag: 'Not ready yet', says: [['R', 'Honestly, that’s the best time to talk. The best exits start 12 to 36 months out.'], ['R', 'Glidepath strengthens what buyers pay for: provable profit, a team that runs without you, and spread-out customer risk.'], ['P', 'And a free Aldes valuation tells you where you stand today, with no obligation.']],
      options: [['Show me how ready I am', 'end_check'], ['Start with a free valuation', 'end_valuation'], ['Talk it through with you', 'end_talk']] },

    // BUY
    buy: { says: [['P', 'Great. Which describes you best?']],
      options: [['Buying my first business', 'buy_first'], ['Adding to a business I already run', 'buy_add'], ['Investing, or buying from abroad', 'buy_abroad']] },
    buy_first: { tag: 'Buyer: first business', says: [['P', 'Welcome. You’re swapping a salary for ownership, so the business has to pay you and the bank.'], ['P', 'How will you fund it?']], options: [['Mostly cash', 'buy_cash'], ['With a bank loan', 'buy_bank'], ['Not sure yet', 'buy_bank']] },
    buy_add: { tag: 'Buyer: adding to a business', says: [['R', 'Then the real value is what the two businesses do together: routes, customers and costs. Glidepath maps that before you offer, so you don’t overpay for synergies you can’t deliver.'], ['P', 'How will you fund it?']], options: [['Mostly cash', 'buy_cash'], ['With a bank loan', 'buy_bank'], ['Not sure yet', 'buy_bank']] },
    buy_abroad: { tag: 'Buyer: investor or from abroad', says: [['R', 'Four things need more care across borders: how money comes in and goes out, approvals, due diligence at a distance, and who runs it day to day.'], ['P', 'Aldes has buyers and businesses across South Africa and Namibia, and we work with investors wherever they are.']], options: [['Read the cross-border guide', 'end_buyguide'], ['Tell you what I’m looking for', 'end_buy']] },
    buy_cash: { tag: 'Funding: cash', says: [['P', 'That makes you a strong buyer. Register with Aldes and you get exclusive businesses before they go online.'], ['R', 'And before you offer, test the numbers. Cash buyers carry all the risk themselves.']], options: [['Tell you what I’m looking for', 'end_buy'], ['Read the buyer’s guide', 'end_buyguide']] },
    buy_bank: { tag: 'Funding: bank or not sure', says: [['R', 'Then the deal lives or dies on the bank. Banks lend on cash flow, not on a business’s name.'], ['R', 'Glidepath builds a finance pack: the numbers and the plan your bank needs to say yes.']], options: [['Tell you what I’m looking for', 'end_buy'], ['Read the buyer’s guide', 'end_buyguide']] },

    // ADVISER
    adv: { tag: 'Adviser', says: [['P', 'Thank you. An adviser who knows the owner is often the best person to start the conversation.'], ['R', 'Your client gets the Aldes network and process plus a Glidepath pack a bank can lend on, and you’re kept informed throughout.']], options: [['Introduce a client', 'end_adv'], ['Talk it through first', 'end_talk']] },

    // FAQ
    faq: { says: [['P', 'Ask away. Here are the questions owners often ask:']],
      options: [['How is my business valued?', 'faq_value'], ['Auction or private treaty?', 'end_route'], ['Will my staff find out?', 'faq_staff'], ['What does it cost?', 'faq_cost'], ['How long does a sale take?', 'faq_time'], ['Something else', 'end_talk']] },
    faq_value: { says: [['P', 'Aldes uses a three-prong method that looks at the business from three angles to land on a market-related price.'], ['R', 'Glidepath then tests that price from the buyer’s side: what they can prove, fund and pay back. That’s the number that holds.']], options: [['Get a free valuation', 'end_valuation'], ['Another question', 'faq']] },
    faq_staff: { says: [['P', 'Not from us. Buyers sign an NDA before they learn your name, and viewings are arranged discreetly.'], ['R', 'When it is time to tell your team, we help you plan how and when.']], options: [['What’s the first step?', 'end_valuation'], ['Another question', 'faq']] },
    faq_cost: { says: [['P', 'Every sale is different, so we explain every cost up front, in writing, before you commit to anything.'], ['R', 'Aldes and Glidepath are separate businesses, and each is appointed on its own terms. The valuation and the first conversation are free.']], options: [['Get a free valuation', 'end_valuation'], ['Talk to us', 'end_talk']] },
    faq_time: { says: [['P', 'An auction campaign takes about six weeks to auction day. A private treaty sale depends on the business and the buyer.'], ['R', 'The biggest delay is usually information. Get the numbers and documents ready first and everything moves faster.']], options: [['Check how ready I am', 'end_check'], ['Another question', 'faq']] },

    // ENDS
    end_valuation: { end: { who: 'P', text: 'Next step: a free, confidential valuation. It goes to both of us, and we’ll come back to you.', cta: 'valuation' } },
    end_numbers: { end: { who: 'R', text: 'Next step: 30 minutes on your numbers. We’ll show you what a buyer’s accountant and bank will look for, and what to fix first.', cta: 'call' } },
    end_check: { end: { who: 'R', text: 'Start with the two-minute readiness check. You’ll get a plan showing what Aldes does, what Glidepath does and what we do together.', cta: 'check' } },
    end_route: { end: { who: 'P', text: 'Use the chooser to see whether auction or private treaty fits your sale, then let’s talk it through.', cta: 'route' } },
    end_buy: { end: { who: 'P', text: 'Tell us what you’re looking for: sector, area, size and timing. We’ll match you, and register you with Aldes for exclusive businesses.', cta: 'buy' } },
    end_buyguide: { end: { who: 'R', text: 'Our buyer’s guide covers the steps, the questions to ask, due diligence, finance and buying across borders.', cta: 'buyguide' } },
    end_adv: { end: { who: 'P', text: 'Send us a short note about your client and what they need. We keep it confidential and keep you informed.', cta: 'adv' } },
    end_talk: { end: { who: 'R', text: 'Let’s talk. Pick whatever suits you best.', cta: 'talk' } },
  };

  // ---------- styles ----------
  const css = `
  .gb-launch{position:fixed;right:20px;bottom:20px;z-index:1000;display:flex;align-items:center;gap:10px;background:#0E1F3D;color:#fff;border:2px solid #FEC127;border-radius:40px;padding:6px 16px 6px 6px;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 30px rgba(14,31,61,.35);transition:transform .2s}
  .gb-launch:hover{transform:translateY(-2px)}.gb-launch:focus-visible{outline:3px solid #FEC127;outline-offset:3px}
  .gb-faces{display:flex}.gb-faces img{width:38px!important;height:38px!important;max-width:none;margin:0;padding:0;border-radius:50%;object-fit:cover;border:2px solid #0E1F3D;background:#fff}
  .gb-faces{gap:4px}
  .gb-faces .gb-fp{box-shadow:0 0 0 2px #1F5FBF}.gb-faces .gb-fr{box-shadow:0 0 0 2px #E3B341}
  .gb-dot{position:absolute;top:4px;left:40px;width:10px;height:10px;border-radius:50%;background:#3ED07A;border:2px solid #0E1F3D}
  .gb-nudge{position:fixed;right:20px;bottom:84px;z-index:1000;max-width:270px;background:#fff;color:#16233F;border-radius:14px 14px 4px 14px;padding:12px 34px 12px 14px;font:15px/1.4 Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(14,31,61,.25);cursor:pointer;animation:gbIn .35s ease}
  .gb-nudge button{position:absolute;top:6px;right:6px;border:0;background:none;font-size:18px;color:#6b7891;cursor:pointer;width:28px;height:28px}
  .gb-panel{position:fixed;right:20px;bottom:20px;z-index:1001;width:min(400px,calc(100vw - 24px));height:min(640px,calc(100vh - 40px));display:flex;flex-direction:column;background:#F5F7FA;border-radius:18px;overflow:hidden;box-shadow:0 20px 60px rgba(14,31,61,.45);font:15px/1.45 Inter,system-ui,sans-serif;color:#16233F;animation:gbIn .25s ease}
  @media(max-width:520px){.gb-panel{right:0;bottom:0;width:100vw;height:100dvh;border-radius:0}.gb-launch{right:12px;bottom:12px}.gb-nudge{right:12px;bottom:76px}}
  .gb-head{background:linear-gradient(135deg,#16233F,#1F5FBF);color:#fff;padding:14px 14px 14px 16px;display:flex;align-items:center;gap:12px}
  .gb-head b{font:800 16px Montserrat,system-ui,sans-serif;display:block}.gb-head small{color:#c9d3e4;font-size:12.5px}
  .gb-head .gb-x,.gb-head .gb-re{margin-left:auto;background:rgba(255,255,255,.12);border:0;color:#fff;border-radius:50%;width:36px;height:36px;font-size:18px;cursor:pointer;flex:none}
  .gb-head .gb-re{margin-left:auto;font-size:16px}.gb-head .gb-x{margin-left:6px}
  .gb-log{flex:1;min-height:0;overflow-y:auto;padding:16px 14px 8px;display:flex;flex-direction:column;gap:10px}
  .gb-msg{display:flex;gap:8px;align-items:flex-end;max-width:92%;animation:gbIn .25s ease}
  .gb-msg img{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none;background:#fff}
  .gb-msg.P img{box-shadow:0 0 0 2px #1F5FBF}.gb-msg.R img{box-shadow:0 0 0 2px #E3B341}
  .gb-bub{background:#fff;border:1px solid #DFE6F2;border-radius:14px 14px 14px 4px;padding:9px 12px}
  .gb-bub i{display:block;font:700 11px Montserrat,system-ui,sans-serif;font-style:normal;letter-spacing:.04em;margin-bottom:2px}
  .gb-msg.P .gb-bub i{color:#1F5FBF}.gb-msg.R .gb-bub i{color:#8A6A22}
  .gb-msg.same img{visibility:hidden}.gb-msg.same .gb-bub i{display:none}
  .gb-you{align-self:flex-end;background:#16233F;color:#fff;border-radius:14px 14px 4px 14px;padding:9px 12px;max-width:85%;animation:gbIn .2s ease}
  .gb-typing .gb-bub{display:flex;gap:4px;padding:13px 12px}.gb-typing .gb-bub span{width:7px;height:7px;border-radius:50%;background:#9fb0cc;animation:gbDot 1s infinite}
  .gb-typing .gb-bub span:nth-child(2){animation-delay:.15s}.gb-typing .gb-bub span:nth-child(3){animation-delay:.3s}
  .gb-opts{padding:8px 14px 14px;display:flex;flex-wrap:wrap;gap:8px;border-top:1px solid #DFE6F2;background:#fff;max-height:45%;overflow-y:auto}
  .gb-opts button,.gb-opts a{font:600 14px Inter,system-ui,sans-serif;border:1.5px solid #1F5FBF;color:#1F5FBF;background:#fff;border-radius:20px;padding:9px 14px;cursor:pointer;text-decoration:none;min-height:40px;display:inline-flex;align-items:center}
  .gb-opts button:hover,.gb-opts a:hover{background:#EEF3FC}
  .gb-opts .gold{background:#FEC127;border-color:#FEC127;color:#0E1F3D}.gb-opts .gold:hover{background:#f4b40f}
  .gb-opts .navy{background:#16233F;border-color:#16233F;color:#fff}
  .gb-log:focus-visible{outline:3px solid #FEC127;outline-offset:-3px}
  .gb-opts button:focus-visible,.gb-opts a:focus-visible,.gb-head button:focus-visible{outline:3px solid #FEC127;outline-offset:2px}
  .gb-opts .wa{border-color:#128C4A;color:#0B6B37}.gb-opts .wa:hover{background:#EAF7EF}
  .gb-note{font-size:12px;color:#55627A;width:100%;margin-top:2px}
  .gb-path{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.gb-path span{font-size:12px;background:#EEF3FC;color:#16233F;border-radius:10px;padding:2px 8px}
  .gb-panel[hidden],.gb-launch[hidden]{display:none!important}
  @keyframes gbIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  @keyframes gbDot{0%,80%,100%{opacity:.3}40%{opacity:1}}
  @media(prefers-reduced-motion:reduce){.gb-launch,.gb-nudge,.gb-panel,.gb-msg,.gb-you{animation:none;transition:none}.gb-typing{display:none}}
  @media print{.gb-launch,.gb-nudge,.gb-panel{display:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- elements ----------
  const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); if (html) e.innerHTML = html; return e; };
  const faces = `<span class="gb-faces"><img class="gb-fp" src="${IMG.P}" alt=""><img class="gb-fr" src="${IMG.R}" alt=""></span>`;
  const launch = el('button', { type: 'button', class: 'gb-launch', 'aria-haspopup': 'dialog', 'aria-label': 'Talk to Peet and Ryan' }, `${faces}<span>Ask Peet &amp; Ryan</span>`);
  document.body.appendChild(launch);

  const panel = el('div', { class: 'gb-panel', role: 'dialog', 'aria-modal': 'false', 'aria-label': 'Talk to Peet and Ryan', hidden: '' });
  panel.innerHTML = `<div class="gb-head">${faces}<div><b>Peet &amp; Ryan</b><small>Aldes × Glidepath · we read every message</small></div><button type="button" class="gb-re" aria-label="Start again" title="Start again">↺</button><button type="button" class="gb-x" aria-label="Close">×</button></div>
  <div class="gb-log" role="log" aria-live="polite" tabindex="0" aria-label="Conversation"></div><div class="gb-opts"></div>`;
  document.body.appendChild(panel);
  const log = panel.querySelector('.gb-log'), opts = panel.querySelector('.gb-opts');
  new ResizeObserver(() => scroll()).observe(opts);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- state ----------
  let path = [], lastWho = null, busy = false, started = false;
  const KEY = 'agGuide';
  const store = { get() { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }, set(v) { try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} } };

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const say = (who, text) => { const m = el('div', { class: `gb-msg ${who}${lastWho === who ? ' same' : ''}` }, `<img src="${IMG[who]}" alt=""><div class="gb-bub"><i>${NAME[who]}</i>${text}</div>`); log.appendChild(m); lastWho = who; scroll(); };
  const you = text => { log.appendChild(el('div', { class: 'gb-you' }, text)); lastWho = null; scroll(); };
  const typing = who => { const t = el('div', { class: `gb-msg ${who} gb-typing${lastWho === who ? ' same' : ''}` }, `<img src="${IMG[who]}" alt=""><div class="gb-bub"><span></span><span></span><span></span></div>`); log.appendChild(t); scroll(); return t; };
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));

  async function speak(lines) {
    busy = true; opts.innerHTML = '';
    for (const [who, text] of lines) {
      const t = typing(who); await wait(Math.min(1400, 450 + text.length * 9)); t.remove(); say(who, text); await wait(180);
    }
    busy = false;
  }

  const summary = () => {
    const tags = path.map(k => N[k] && N[k].tag).filter(Boolean);
    const picks = path.map(k => N[k] && N[k]._picked).filter(Boolean);
    return `Hi Peet and Ryan,\n\nI used the guide on aldesglidepath.com.\n${tags.length ? '\n' + tags.join('\n') + '\n' : ''}\nMy choices: ${picks.join(' → ') || '(none)'}\n\nAbout me (optional):\nName:\nBusiness or what I’m looking for:\nCountry:\nBest way to reach me:\n`;
  };
  const waText = () => {
    const tags = path.map(k => N[k] && N[k].tag).filter(Boolean);
    const picks = path.map(k => N[k] && N[k]._picked).filter(Boolean);
    return `Hi Peet, I used the Aldes × Glidepath guide.${tags.length ? ' ' + tags.join(' · ') + '.' : ''} My choices: ${(picks.join(' → ') || '(none)').replace(/[.?!]$/, '')}. Please could you and Ryan get back to me?`;
  };
  const whatsapp = () => WHATSAPP ? `<a href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waText())}" target="_blank" rel="noopener" class="wa"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" style="margin-right:6px"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.1 5.1 0 0 0 1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c0-.1-.2-.2-.5-.3z"/></svg>WhatsApp Peet</a>` : '';
  const mailto = subject => `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary())}`;

  function endOptions(cta) {
    const a = (label, href, cls = '', ext = false) => `<a class="${cls}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
    const live = LIVE_CHAT ? `<button type="button" class="navy" data-live>Chat live now</button>` : '';
    const map = {
      valuation: a('Get a free valuation', mailto('Free valuation'), 'gold') + a('Book 30 minutes with us', CAL, '', true),
      call: a('Book 30 minutes with us', CAL, 'gold', true) + a('Email us instead', mailto('My numbers')),
      check: a('Take the readiness check', root + '#check', 'gold') + a('Get a free valuation', mailto('Free valuation')),
      route: a('Compare the routes', root + '#route', 'gold') + a('Talk it through with us', CAL, '', true),
      buy: a('Tell us what you’re looking for', mailto('Looking to buy a business'), 'gold') + a('Register with Aldes', 'https://aldes.co.za/register-as-a-buyer', '', true),
      buyguide: a('Read the buyer’s guide', root + 'buy-a-business/', 'gold') + a('Tell us what you’re looking for', mailto('Looking to buy a business')),
      adv: a('Introduce a client', mailto('Introducing a client'), 'gold') + a('Book 30 minutes with us', CAL, '', true),
      talk: a('Book 30 minutes with us', CAL, 'gold', true) + a('Email us both', mailto('A question for Peet and Ryan')),
    };
    opts.innerHTML = live + (map[cta] || map.talk) + a('See my plan', root + 'your-plan/', 'navy') + whatsapp() + `<button type="button" data-go="start">Start again</button><span class="gb-note">Email and WhatsApp open with your choices filled in. Nothing is sent until you press send.</span>`;
  }

  async function go(key, label) {
    if (busy) return;
    const node = N[key]; if (!node) return;
    if (label) { const prev = path[path.length - 1]; if (prev && N[prev]) N[prev]._picked = label; you(label); }
    path.push(key); store.set(path.map(k => [k, N[k] && N[k]._picked || null]));
    try { localStorage.setItem('agGuideSummary', JSON.stringify({ tags: path.map(k => N[k] && N[k].tag).filter(Boolean), picks: path.map(k => N[k] && N[k]._picked).filter(Boolean), at: Date.now() })); } catch (e) {}
    if (node.end) {
      await speak([[node.end.who, node.end.text]]);
      endOptions(node.end.cta);
    } else {
      await speak(node.says);
      opts.innerHTML = node.options.map(([l, n]) => `<button type="button" data-go="${n}">${l}</button>`).join('');
    }
    scroll(); requestAnimationFrame(scroll);
    const first = opts.querySelector('button,a'); if (first && document.activeElement && panel.contains(document.activeElement)) first.focus({ preventScroll: true });
  }

  function reset() { path = []; lastWho = null; log.innerHTML = ''; Object.values(N).forEach(n => delete n._picked); store.set(null); go(page === 'buy' ? 'buy' : 'start'); }

  opts.addEventListener('click', e => {
    const b = e.target.closest('[data-go]'); if (b) { if (b.dataset.go === 'start') { reset(); return; } go(b.dataset.go, b.textContent); return; }
    if (e.target.closest('[data-live]') && LIVE_CHAT) LIVE_CHAT();
  });

  function open() {
    panel.hidden = false; launch.hidden = true; nudgeOff();
    if (!started) { started = true; if (page === 'buy') { say('P', 'Hi, I’m Peet from Aldes, and this is Ryan from Glidepath.'); go('buy'); } else if (page === 'sell') { say('P', 'Hi, I’m Peet from Aldes, and this is Ryan from Glidepath.'); go('sell'); } else go('start'); }
    setTimeout(() => (opts.querySelector('button,a') || panel.querySelector('.gb-x')).focus({ preventScroll: true }), reduce ? 0 : 60);
  }
  function close() { panel.hidden = true; launch.hidden = false; launch.focus(); }
  launch.addEventListener('click', open);
  panel.querySelector('.gb-x').addEventListener('click', close);
  panel.querySelector('.gb-re').addEventListener('click', reset);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) close(); });
  document.querySelectorAll('[data-guide]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(); }));

  // ---------- gentle nudge, once per visit ----------
  let nudge = null;
  const nudgeOff = () => { if (nudge) { nudge.remove(); nudge = null; } try { sessionStorage.setItem('agNudge', '1'); } catch (e) {} };
  let seen = false; try { seen = !!sessionStorage.getItem('agNudge'); } catch (e) {}
  if (!seen) setTimeout(() => {
    if (!panel.hidden || nudge) return;
    nudge = el('div', { class: 'gb-nudge', role: 'status' }, `Not sure where to start? We’ll point you to the right next step in under a minute.<button type="button" aria-label="Dismiss">×</button>`);
    nudge.addEventListener('click', e => { if (e.target.tagName === 'BUTTON') nudgeOff(); else open(); });
    document.body.appendChild(nudge);
  }, 15000);


  // ---------- email safety net: if no email app opens, offer copy and WhatsApp ----------
  (() => {
    const css2 = `.mt-box{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:1200;width:min(440px,calc(100vw - 24px));background:#fff;color:#16233F;border:2px solid #FEC127;border-radius:14px;padding:16px 16px 14px;box-shadow:0 18px 50px rgba(14,31,61,.35);font:15px/1.45 Inter,system-ui,sans-serif}
    .mt-box b{font:800 16px Montserrat,system-ui,sans-serif;display:block;margin-bottom:4px}.mt-box p{margin:0 0 10px;color:#3A4558}
    .mt-box code{background:#F5F7FA;border-radius:6px;padding:2px 6px;font:14px Inter,system-ui,sans-serif;user-select:all}
    .mt-row{display:flex;flex-wrap:wrap;gap:8px}.mt-row button,.mt-row a{font:600 14px Inter,system-ui,sans-serif;border:1.5px solid #16233F;color:#16233F;background:#fff;border-radius:8px;padding:9px 12px;cursor:pointer;text-decoration:none;min-height:42px;display:inline-flex;align-items:center}
    .mt-row .g{background:#FEC127;border-color:#FEC127}.mt-x{position:absolute;top:6px;right:8px;border:0;background:none;font-size:20px;cursor:pointer;color:#55627A;width:36px;height:36px}
    .mt-row button:focus-visible,.mt-row a:focus-visible,.mt-x:focus-visible{outline:3px solid #FEC127;outline-offset:2px}`;
    const s = document.createElement('style'); s.textContent = css2; document.head.appendChild(s);
    let box = null;
    const close = () => { if (box) { box.remove(); box = null; } };
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="mailto:"]'); if (!a) return;
      const href = a.getAttribute('href'); let left = false;
      const mark = () => { left = true; };
      window.addEventListener('blur', mark, { once: true }); document.addEventListener('visibilitychange', mark, { once: true });
      setTimeout(() => {
        window.removeEventListener('blur', mark); if (left || document.hidden) return;
        const q = new URLSearchParams(href.split('?')[1] || ''); const to = decodeURIComponent(href.slice(7).split('?')[0]);
        const text = (q.get('subject') ? q.get('subject') + '\n\n' : '') + (q.get('body') || '');
        close(); box = document.createElement('div'); box.className = 'mt-box'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Email not opening?');
        box.innerHTML = `<button type="button" class="mt-x" aria-label="Close">×</button><b>Email didn’t open?</b><p>No problem. Copy your message and send it from any email to <code>${to.split(',').join('</code> and <code>')}</code>, or WhatsApp Peet.</p>
        <div class="mt-row"><button type="button" class="g" data-copy>Copy message</button><button type="button" data-copyto>Copy addresses</button><a href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hi Peet (and Ryan), ' + text)}" target="_blank" rel="noopener">WhatsApp Peet</a></div>`;
        document.body.appendChild(box); box.querySelector('[data-copy]').focus();
        box.addEventListener('click', async ev => {
          if (ev.target.closest('.mt-x')) return close();
          const which = ev.target.closest('[data-copy]') ? text : ev.target.closest('[data-copyto]') ? to.split(',').join(', ') : null;
          if (which === null) return;
          try { await navigator.clipboard.writeText(which); ev.target.textContent = 'Copied'; } catch (err) { ev.target.textContent = 'Select the text above to copy'; }
        });
      }, 1200);
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  })();

  // ---------- keep the corner button off the questions and forms ----------
  (() => {
    const st2 = document.createElement('style');
    st2.textContent = '.gb-launch.gb-away,.gb-nudge.gb-away{opacity:0;transform:translateY(16px) scale(.9);pointer-events:none;visibility:hidden}.gb-launch{transition:opacity .2s,transform .2s,visibility .2s}@media(prefers-reduced-motion:reduce){.gb-launch{transition:none}}';
    document.head.appendChild(st2);
    const zones = [...document.querySelectorAll('#check, #rq, .yp-ask, #askform, form, [data-no-guide]')];
    if (!zones.length || !('IntersectionObserver' in window)) return;
    const showing = new Set();
    const apply = () => { const away = showing.size > 0; launch.classList.toggle('gb-away', away); launch.setAttribute('aria-hidden', away ? 'true' : 'false'); launch.tabIndex = away ? -1 : 0; const n = document.querySelector('.gb-nudge'); if (n) n.classList.toggle('gb-away', away); };
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? showing.add(e.target) : showing.delete(e.target)); apply(); }, { rootMargin: '-10% 0px -10% 0px' });
    zones.forEach(z => io.observe(z));
  })();
  window.AldesGlidepathGuide = { open, close };
})();
