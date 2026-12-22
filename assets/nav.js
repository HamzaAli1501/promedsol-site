(function () {
  var script = document.currentScript;
  var MENU = [
    { label: 'Home', href: 'index.html', pages: ['index.html', ''] },
    {
      label: 'About ProMED', href: 'about-us.html', pages: ['about-us.html'],
      items: [
        ['about-us.html#who', 'Our Story', 'Our identity & journey'],
        ['about-us.html#mission', 'Mission & Vision', 'Purpose & direction'],
        ['about-us.html#values', 'Core Values', 'Our principles'],
        ['about-us.html#leadership', 'Leadership Team', 'Our leaders'],
        ['about-us.html#milestones', 'Milestones', 'Our journey 2019-2026']
      ]
    },
    {
      label: 'ProMED Clinical Expertise Department', href: 'promed-command-center.html',
      pages: ['promed-command-center.html', 'central-operations-sales.html', 'central-operations-services.html', 'operations-partnership.html', 'operations-sales.html', 'operations-service.html'],
      items: [
        ['central-operations-sales.html', 'Sales Division', 'Equipment & solutions'],
        ['central-operations-services.html', 'Services Division', 'Maintenance & support'],
        ['operations-partnership.html', 'Equipment Rental & Partnership', 'Flexible solutions']
      ]
    },
    { label: 'ProMED Connect', href: 'promed-connect.html', pages: ['promed-connect.html'] },
    { label: 'Team Members', href: 'team-expertise.html', pages: ['team-expertise.html'] },
    { label: 'Contact', href: 'contact-support.html', pages: ['contact-support.html'] }
  ];

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  var current = location.pathname.split('/').pop().toLowerCase();
  var ICO_MAIL = '<svg class="pm-tb-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>';
  var ICO_PHONE = '<svg class="pm-tb-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>';
  var ICO_WEB = '<svg class="pm-tb-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/></svg>';
  var top = '<div class="pm-topbar-in"><div class="pm-tb-left"><span>' + ICO_MAIL + '<a href="mailto:info@promedsol.com.pk">info@promedsol.com.pk</a></span><span>' + ICO_PHONE + '<a href="tel:+923265776633">03265-PROMED (776633)</a></span><span class="pm-tb-web">' + ICO_WEB + '<a href="https://www.promedsol.com.pk" target="_blank" rel="noopener">www.promedsol.com.pk</a></span></div><span class="pm-tb-cert">ISO 9001:2015 &nbsp;&middot;&nbsp; PNRA Certified &nbsp;&middot;&nbsp; OEM Authorized</span></div>';
  var html = '<div class="pm-bar">' +
    '<a href="index.html" class="pm-logo" aria-label="ProMED Solutions home">' +
    '<img src="assets/images/promed-logo-light.webp" alt="ProMED Solutions" width="54" height="54">' +
    '<div class="pm-brand"><div class="pm-brand-name">ProMED Solutions</div><div class="pm-brand-tag">Redefining Healthcare</div></div></a>' +
    '<button class="pm-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '<ul class="pm-links">';

  MENU.forEach(function (m) {
    var active = m.pages.indexOf(current) !== -1;
    html += '<li class="pm-item"><a class="pm-link' + (active ? ' active' : '') + '" href="' + m.href + '">' + esc(m.label) + '</a>';
    if (m.items) {
      html += '<button class="pm-caret" type="button" aria-label="Open ' + esc(m.label) + ' submenu">&#9662;</button><div class="pm-drop">';
      m.items.forEach(function (i) {
        html += '<a href="' + i[0] + '"><span class="pm-drop-title">' + esc(i[1]) + '</span><span class="pm-drop-desc">' + esc(i[2]) + '</span></a>';
      });
      html += '</div>';
    }
    html += '</li>';
  });
  html += '<li class="pm-item"><a class="pm-mobile-cta" href="contact-support.html">Get Support</a></li></ul>' +
    '<a href="contact-support.html" class="pm-cta">Get Support</a></div>';

  var topbar = document.createElement('div');
  topbar.className = 'pm-topbar';
  topbar.innerHTML = top;
  script.parentNode.insertBefore(topbar, script);

  var header = document.createElement('div');
  header.className = 'pm-header';
  header.setAttribute('role', 'navigation');
  header.setAttribute('aria-label', 'Main');
  header.innerHTML = html;
  script.parentNode.insertBefore(header, script);

  var toggle = header.querySelector('.pm-toggle');
  var links = header.querySelector('.pm-links');
  toggle.addEventListener('click', function () {
    var on = links.classList.toggle('open');
    toggle.classList.toggle('on', on);
    toggle.setAttribute('aria-expanded', on ? 'true' : 'false');
  });
  header.querySelectorAll('.pm-caret').forEach(function (btn) {
    btn.addEventListener('click', function () { btn.parentNode.classList.toggle('open'); });
  });
})();
