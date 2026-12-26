// nav.js — injeta navegação + rodapé compartilhados em todas as páginas
(function () {
  const currentPage = location.pathname.replace(/\/+$/, '') || '/';

  const navHTML = `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  <style>
    :root{
      --black:#0b0a08; --black-soft:#15130f;
      --gold:#c9a84c; --gold-light:#e4c779;
      --ink:#f4f1e9; --muted:#9a948a; --line:rgba(201,168,76,.2);
    }
    *{margin:0;padding:0;box-sizing:border-box}
    body{background:var(--black);color:var(--ink);font-family:'Jost',sans-serif;font-weight:300}

    /* ── NAV ── */
    #site-nav{
      position:fixed;top:0;left:0;right:0;z-index:1000;
      background:rgba(11,10,8,.88);backdrop-filter:blur(14px);
      border-bottom:1px solid var(--line);
      padding:0 40px;height:70px;
      display:flex;align-items:center;justify-content:space-between;
    }
    .nav-logo{font-family:'Fraunces',serif;font-size:1.45rem;font-weight:400;letter-spacing:.16em;color:var(--gold);text-decoration:none}
    .nav-logo span{color:var(--ink)}
    .nav-links{display:flex;align-items:center;gap:26px;list-style:none}
    .nav-links a{
      font-size:.82rem;letter-spacing:.02em;color:var(--ink);text-decoration:none;
      transition:color .25s;position:relative;font-weight:300;opacity:.85;
    }
    .nav-links a::after{content:'';position:absolute;left:0;bottom:-5px;width:0;height:1px;background:var(--gold);transition:width .25s}
    .nav-links a:hover,.nav-links a.active{color:var(--gold);opacity:1}
    .nav-links a:hover::after,.nav-links a.active::after{width:100%}
    .nav-cta{background:var(--gold);color:#1a1507 !important;padding:9px 20px;border-radius:1px;font-weight:400;opacity:1 !important}
    .nav-cta::after{display:none !important}
    .nav-cta:hover{background:var(--gold-light) !important;color:#1a1507 !important}

    /* Dropdown Protocolos */
    .has-sub{position:relative}
    .has-sub>a{cursor:pointer}
    .has-sub>a .caret{display:inline-block;margin-left:6px;font-size:.7em;transition:transform .25s;opacity:.8}
    .has-sub:hover>a .caret{transform:rotate(180deg)}
    .submenu{position:absolute;top:calc(100% + 14px);left:-18px;min-width:230px;background:rgba(11,10,8,.98);
      backdrop-filter:blur(14px);border:1px solid var(--line);padding:10px 0;display:none;flex-direction:column;gap:0}
    .has-sub:hover .submenu{display:flex}
    .submenu::before{content:'';position:absolute;top:-14px;left:0;right:0;height:14px}
    .submenu li{display:block}
    .submenu a{display:block;padding:10px 22px;font-size:.84rem;white-space:nowrap;opacity:.85}
    .submenu a::after{display:none}
    .submenu a:hover{color:var(--gold);opacity:1;background:rgba(201,168,76,.06)}

    .nav-toggle{display:none;flex-direction:column;gap:5px;cursor:pointer;background:none;border:none;padding:4px}
    .nav-toggle span{display:block;width:24px;height:2px;background:var(--gold);transition:.3s}

    /* ── FOOTER ── */
    #site-footer{background:#070605;border-top:1px solid var(--line);padding:68px 40px 34px}
    .footer-inner{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:48px}
    .footer-brand .footer-logo{font-family:'Fraunces',serif;font-size:1.5rem;font-weight:400;color:var(--ink);letter-spacing:.16em;margin-bottom:14px;display:block}
    .footer-brand p{font-size:.9rem;color:var(--muted);line-height:1.75;max-width:28em}
    .footer-col h4{font-size:.74rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);margin-bottom:16px;font-weight:400}
    .footer-col ul{list-style:none}
    .footer-col ul li{margin-bottom:11px}
    .footer-col ul a,.footer-col ul li{font-size:.9rem;color:var(--muted);text-decoration:none;transition:color .2s}
    .footer-col ul a:hover{color:var(--gold)}
    .footer-bottom{max-width:1180px;margin:46px auto 0;padding-top:24px;border-top:1px solid rgba(201,168,76,.1);
      display:flex;justify-content:space-between;align-items:center;font-size:.8rem;color:#6f6a60}

    /* WhatsApp float */
    .wpp-float{position:fixed;bottom:28px;right:28px;z-index:999;width:56px;height:56px;border-radius:50%;
      background:#25D366;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(37,211,102,.4);text-decoration:none}
    .wpp-float svg{width:28px;height:28px;fill:#fff}

    @media (max-width:860px){
      #site-nav{padding:0 20px}
      .nav-links{display:none;position:absolute;top:70px;left:0;right:0;background:rgba(11,10,8,.98);
        flex-direction:column;padding:26px 20px;gap:22px;border-bottom:1px solid var(--line)}
      .nav-links.open{display:flex}
      .nav-toggle{display:flex}
      .submenu{position:static;display:flex;border:none;background:transparent;backdrop-filter:none;padding:4px 0 8px 14px;min-width:0}
      .has-sub>a .caret{display:none}
      .submenu a{padding:8px 0;opacity:.8}
      .footer-inner{grid-template-columns:1fr;gap:32px}
      .footer-bottom{flex-direction:column;gap:10px;text-align:center}
    }
  </style>

  <nav id="site-nav">
    <a href="/" class="nav-logo">ANI<span>·</span>HU</a>
    <button class="nav-toggle" aria-label="Menu" onclick="document.querySelector('.nav-links').classList.toggle('open')">
      <span></span><span></span><span></span>
    </button>
    <ul class="nav-links">
      <li><a href="/" data-page="/">Início</a></li>
      <li class="has-sub">
        <a>Protocolos <span class="caret">▾</span></a>
        <ul class="submenu">
          <li><a href="/harmonizacao-facial" data-page="/harmonizacao-facial">Protocolo Equilíbrio 360</a></li>
          <li><a href="/profile-triad" data-page="/profile-triad">Profile Triad</a></li>
          <li><a href="/lips-code" data-page="/lips-code">Lips Code</a></li>
          <li><a href="/harmonizacao-corporal" data-page="/harmonizacao-corporal">Body Sculpt</a></li>
          <li><a href="/stria-regen" data-page="/stria-regen">Stria Regen</a></li>
          <li><a href="/endolaser" data-page="/endolaser">Endolaser</a></li>
          <li><a href="/drenagem-lipofuncional" data-page="/drenagem-lipofuncional">Drenagem linfática</a></li>
        </ul>
      </li>
      <li><a href="/blog" data-page="/blog">Blog</a></li>
      <li><a href="https://wa.me/5511966504825?text=Olá!+Gostaria+de+agendar+uma+avaliação." target="_blank" class="nav-cta">Agendar</a></li>
    </ul>
  </nav>

  <a class="wpp-float" href="https://wa.me/5511966504825?text=Olá!+Gostaria+de+mais+informações." target="_blank" aria-label="WhatsApp">
    <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.532 5.855L.057 23.882l6.174-1.619A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.894a9.889 9.889 0 01-5.031-1.375l-.361-.214-3.741.981.998-3.648-.235-.374A9.861 9.861 0 012.106 12C2.106 6.58 6.58 2.106 12 2.106S21.894 6.58 21.894 12 17.42 21.894 12 21.894z"/></svg>
  </a>
  `;

  const footerHTML = `
  <footer id="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <span class="footer-logo">ANI·HU</span>
        <p>Enfermagem estética e dermatológica com o Enf. Nilmar Bispo. Harmonização facial e corporal, Endolaser e saúde integrativa em São Paulo.</p>
      </div>
      <div class="footer-col">
        <h4>Procedimentos</h4>
        <ul>
          <li><a href="/harmonizacao-facial">Protocolo Equilíbrio 360</a></li>
          <li><a href="/profile-triad">Profile Triad</a></li>
          <li><a href="/lips-code">Lips Code</a></li>
          <li><a href="/harmonizacao-corporal">Body Sculpt</a></li>
          <li><a href="/stria-regen">Stria Regen</a></li>
          <li><a href="/endolaser">Endolaser</a></li>
          <li><a href="/drenagem-lipofuncional">Drenagem lipofuncional</a></li>
          <li><a href="/blog">Blog</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contato</h4>
        <ul>
          <li><a href="https://wa.me/5511966504825" target="_blank">WhatsApp (11) 96650-4825</a></li>
          <li><a href="https://instagram.com/drnilmarbispo" target="_blank">@drnilmarbispo</a></li>
          <li>São Bernardo do Campo</li>
          <li>Tatuapé · Paulista</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} ANI-HU · Enf. Nilmar Bispo</span>
      <span>São Paulo · Brasil</span>
    </div>
  </footer>
  `;

  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    if (a.dataset.page && currentPage.startsWith(a.dataset.page) && a.dataset.page !== '/') a.classList.add('active');
    if (a.dataset.page === '/' && (currentPage === '/' || currentPage === '')) a.classList.add('active');
  });

  document.body.style.paddingTop = '70px';

  // ── Google Analytics 4 ──
  (function () {
    const GA_ID = 'G-LKSDMBQ2SG';
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID);

    document.addEventListener('click', function (e) {
      const a = e.target.closest('a');
      if (!a || !a.href) return;
      const href = a.href.toLowerCase();
      const txt = (a.textContent || '').trim().toLowerCase();
      if (href.includes('wa.me') || href.includes('whatsapp')) {
        const isAgendar = txt.includes('agendar') || a.classList.contains('nav-cta');
        gtag('event', isAgendar ? 'click_agendar' : 'click_whatsapp', { event_category: 'contato', event_label: location.pathname });
      } else if (href.includes('instagram.com')) {
        gtag('event', 'click_instagram', { event_category: 'contato', event_label: location.pathname });
      }
    });
  })();
})();
