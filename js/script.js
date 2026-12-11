(function () {
  /* localStorage throws when storage is blocked; the page must still render. */
  function getStore(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function setStore(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  /* ── Current language (URL /<lang>/ wins, then ?lang=, then saved, else pt-BR) ── */
  function langFromPath() {
    var seg = location.pathname.split('/').filter(Boolean)[0];
    return Object.prototype.hasOwnProperty.call(i18n, seg) ? seg : null;
  }
  function langFromQuery() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      return Object.prototype.hasOwnProperty.call(i18n, q) ? q : null;
    } catch (e) { return null; }
  }
  var storedLang = getStore('cv-lang');
  let currentLang = langFromPath() || langFromQuery() ||
    (Object.prototype.hasOwnProperty.call(i18n, storedLang) ? storedLang : 'pt');

  /* ── Live São Paulo (BRT) clock ── */
  var clockTimer = null;
  function updateClock() {
    var el = document.getElementById('brt-clock');
    if (!el) return;
    var locale = currentLang === 'pt' ? 'pt-BR' : currentLang === 'fr' ? 'fr-FR' : currentLang === 'ar' ? 'ar-EG' : 'en-US';
    try {
      var time = new Intl.DateTimeFormat(locale, { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' }).format(new Date());
      el.textContent = '· São Paulo ' + time + ' BRT';
    } catch (e) { el.textContent = ''; }
  }

  /* ── I18n: apply translations to DOM ── */
  function applyLang(lang, updateUrl) {
    currentLang = lang;
    setStore('cv-lang', lang);

    /* keep home language URLs in sync when switching with the buttons */
    if (updateUrl && location.protocol.indexOf('http') === 0) {
      var first = location.pathname.split('/').filter(Boolean)[0];
      if (!first || Object.prototype.hasOwnProperty.call(i18n, first)) {
        try { history.pushState(null, '', '/' + lang + '/'); } catch (e) {}
      }
    }

    const t = i18n[lang];
    if (!t) return;

    /* html lang + direction */
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('rtl', lang === 'ar');

    /* lang buttons */
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    /* name */
    setText('name-text', t.nameText);
    document.title = t.pageTitle || document.title;

    /* name badge */
    var badgeEl = document.getElementById('badge');
    if (badgeEl) badgeEl.textContent = t.badge;

    /* theme labels */
    var themeLabel = document.getElementById('themeLabel');
    if (themeLabel) {
      var isLight = document.body.classList.contains('light');
      themeLabel.textContent = isLight ? t.themeLight : t.themeDark;
    }

    /* profile */
    setText('profile-title', t.profile);
    setText('profile-text', t.profileText);

    /* skills headings */
    setText('skills-title', t.technicalSkills);
    setText('containers-label', t.platformLabel);
    setText('cicd-label', t.cicd);
    setText('iac-label', t.cloudIacLabel);
    setText('security-label', t.securityGuardrailsLabel);
    setText('monitoring-label', t.monitoring);
    setText('networking-label', t.networking);
    setText('virt-label', t.virt);

    /* languages section */
    setText('lang-title', t.languages);
    setText('lang-arabic-name', t.langArabic);
    setText('lang-arabic-level', t.langArabicLevel);
    setText('lang-french-name', t.langFrench);
    setText('lang-french-level', t.langFrenchLevel);
    setText('lang-english-name', t.langEnglish);
    setText('lang-english-level', t.langEnglishLevel);
    setText('lang-portuguese-name', t.langPortuguese);
    setText('lang-portuguese-level', t.langPortugueseLevel);

    /* achievements */
    setText('ach-title', t.achievements);
    var achList = document.getElementById('ach-list');
    if (achList) {
      achList.innerHTML = '';
      t.ach.forEach(function (text) {
        var li = document.createElement('li');
        li.textContent = text;
        achList.appendChild(li);
      });
    }

    /* education */
    setText('edu-title', t.education);
    var eduContainer = document.getElementById('edu-container');
    if (eduContainer) {
      eduContainer.innerHTML = '';
      t.edu.forEach(function (item) {
        var div = document.createElement('div');
        div.className = 'edu-item' + (eduContainer.children.length > 0 ? ' mt-1' : '');
        div.innerHTML = '<strong>' + item.title + '</strong><br />' +
          '<span class="meta">' + item.desc + '</span>' +
          '<span class="meta">' + item.meta + '</span>';
        eduContainer.appendChild(div);
      });
    }

    /* experience */
    var expContainer = document.getElementById('exp-container');
    if (expContainer) {
      expContainer.innerHTML = '';
      t.exp.forEach(function (exp, idx) {
        var block = document.createElement('div');
        block.className = 'exp-block fade-in';
        var expRoles = [['devops', 'appsec', 'cloud'], ['devops', 'appsec', 'cloud'], ['devops', 'cloud'], ['cloud']];
        block.dataset.role = (expRoles[idx] || []).join(' ');

        var header = document.createElement('div');
        header.className = 'exp-header';
        header.innerHTML = '<span><span class="role">' + exp.role + '</span> <span class="company">· ' + exp.company + '</span></span>' +
          '<span class="period">' + exp.period + '</span>';
        block.appendChild(header);

        var desc = document.createElement('div');
        desc.className = 'exp-desc';

        var ul = document.createElement('ul');
        exp.bullets.forEach(function (b) {
          var li = document.createElement('li');
          li.textContent = b;
          ul.appendChild(li);
        });
        desc.appendChild(ul);

        var techDiv = document.createElement('div');
        techDiv.className = 'tech-stack';
        exp.tech.forEach(function (tName) {
          var span = document.createElement('span');
          span.textContent = tName;
          techDiv.appendChild(span);
        });
        desc.appendChild(techDiv);

        block.appendChild(desc);
        expContainer.appendChild(block);
      });

      /* re-observe new fade-in elements */
      observeFadeIn();
      applyRoleFilter(currentRole);
    }

    /* location & work authorization */
    setText('location-text', t.locationText);

    /* footer */
    setText('footer-text', t.footer);

    /* QR codes */
    setText('qr-whatsapp-label', t.qrWhatsapp);
    setText('qr-portfolio-label', t.qrPortfolio);
    var waLink = document.getElementById('qr-whatsapp-link');
    if (waLink) waLink.setAttribute('aria-label', t.qrWhatsapp);
    var portfolioLink = document.getElementById('qr-portfolio-link');
    if (portfolioLink) portfolioLink.setAttribute('aria-label', t.qrPortfolio);
    setText('qr-linkedin-label', t.qrLinkedin);
    var linkedinLink = document.getElementById('qr-linkedin-link');
    if (linkedinLink) linkedinLink.setAttribute('aria-label', t.qrLinkedin);
    setText('qr-repository-label', t.qrRepository);
    var repositoryLink = document.getElementById('qr-repository-link');
    if (repositoryLink) repositoryLink.setAttribute('aria-label', t.qrRepository);

    /* PDF download follows the active locale */
    var pdfLink = document.getElementById('downloadPdf');
    if (pdfLink) {
      pdfLink.href = '/assets/cv/cv-' + lang + '.pdf';
      pdfLink.setAttribute('download', 'Mohamed-Rafaa-Tounekti-CV-' + lang + '.pdf');
    }

    /* mobile sticky CTA */
    setText('mobile-wa-label', t.qrWhatsapp);
    setText('wa-chip-label', t.qrWhatsapp);
    setText('share-label', t.shareLabel);
    setText('qr-dialog-title', t.shareLabel);
    setText('feat-arch-t', t.featArchT);
    setText('feat-arch-d', t.featArchD);
    setText('feat-cli-t', t.featCliT);
    setText('feat-cli-d', t.featCliD);
    setText('feat-case-t', t.featCaseT);
    setText('feat-case-d', t.featCaseD);
    var qrClose = document.getElementById('qrClose');
    if (qrClose) qrClose.setAttribute('aria-label', t.closeDialog);
    var mobileWa = document.getElementById('mobileWhatsapp');
    if (mobileWa) mobileWa.href = 'https://wa.me/5511929017154?text=' + encodeURIComponent(t.whatsappMsg);
    var mobilePdf = document.getElementById('mobilePdf');
    if (mobilePdf && pdfLink) {
      mobilePdf.href = pdfLink.href;
      mobilePdf.setAttribute('download', pdfLink.getAttribute('download') || '');
    }

    var vcardLink = document.getElementById('downloadVcard');
    if (vcardLink) vcardLink.setAttribute('aria-label', t.downloadVcard);

    /* hero and footer navigation */
    setText('hero-text', t.heroText);
    setText('nav-architecture', t.navArchitecture);
    setText('nav-cli', t.navCli);
    setText('nav-case-studies', t.navCaseStudies);
    setText('nav-privacy', t.navPrivacy);
    setText('availability-text', t.availabilityText);
    setText('nav-article', t.navArticle);
    setText('nav-projects', t.navProjects);
    setText('skip-link', t.skipText);
    setText('role-filter-label', t.roleFilterLabel);
    setText('role-all', t.roleAll);
    setText('role-devops', t.roleDevops);
    setText('role-appsec', t.roleAppsec);
    setText('role-cloud', t.roleCloud);
    /* footer page links stay inside the active language prefix */
    var navPaths = {
      'nav-architecture': 'architecture/',
      'nav-cli': 'cli/',
      'nav-case-studies': 'case-studies/',
      'nav-privacy': 'privacy/',
      'nav-article': 'artigos/ci-cd-seguro-gitlab-trivy/',
      'nav-projects': 'projects/'
    };
    Object.keys(navPaths).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.href = '/' + lang + '/' + navPaths[id];
    });
    setText('proof-docker-label', t.proofDockerLabel);
    setText('proof-services-label', t.proofServicesLabel);
    setText('proof-outages-label', t.proofOutagesLabel);
    setText('proof-basis', t.proofBasis);
    setText('proof-outages-sub', t.proofOutagesSub);
    setText('proof-docker-sub', t.proofDockerSub);

    /* recruiter FAQ */
    setText('faq-title', t.faqTitle);
    setText('faq-work-q', t.faqWorkQ);
    setText('faq-work-a', t.faqWorkA);
    setText('faq-remote-q', t.faqRemoteQ);
    setText('faq-remote-a', t.faqRemoteA);
    setText('faq-level-q', t.faqLevelQ);
    setText('faq-level-a', t.faqLevelA);
    setText('faq-langs-q', t.faqLangsQ);
    setText('faq-langs-a', t.faqLangsA);
    updateClock();

    /* JSON Resume link follows the active locale */
    var apiLink = document.getElementById('cvApiLink');
    if (apiLink) apiLink.href = '/cv-' + lang + '.json';
  }

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  /* ── Dark mode toggle ── */
  var toggle = document.getElementById('themeToggle');
  var themeIcon = toggle && toggle.querySelector('i');
  var themeLabel = document.getElementById('themeLabel');

  function setTheme(theme) {
    document.body.classList.toggle('light', theme === 'light');
    setStore('cv-theme', theme);
    var t = i18n[currentLang];
    if (themeLabel && t) {
      themeLabel.textContent = theme === 'light' ? t.themeLight : t.themeDark;
    }
    if (themeIcon) {
      themeIcon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
    }
    if (toggle) {
      toggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    }
  }

  var savedTheme = getStore('cv-theme');
  if (savedTheme) setTheme(savedTheme);

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = document.body.classList.contains('light') ? 'dark' : 'light';
      setTheme(next);
    });
  }

  /* ── Language switcher ── */
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(this.dataset.lang, true);
    });
  });

  /* ── Share / QR dialog ── */
  var qrDialog = document.getElementById('qr-dialog');
  var shareBtn = document.getElementById('shareBtn');
  var qrCloseBtn = document.getElementById('qrClose');
  if (shareBtn && qrDialog) {
    shareBtn.addEventListener('click', function () {
      if (typeof qrDialog.showModal === 'function') qrDialog.showModal();
      else qrDialog.setAttribute('open', '');
    });
  }
  if (qrCloseBtn && qrDialog) {
    qrCloseBtn.addEventListener('click', function () { qrDialog.close(); });
  }
  if (qrDialog) {
    qrDialog.addEventListener('click', function (e) { if (e.target === qrDialog) qrDialog.close(); });
  }

  /* ── Role highlight filter ── */
  var currentRole = 'all';
  function applyRoleFilter(role) {
    currentRole = role;
    document.querySelectorAll('.role-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.role === role);
    });
    document.querySelectorAll('[data-role]').forEach(function (el) {
      var roles = (el.dataset.role || '').split(' ');
      el.classList.toggle('is-dim', role !== 'all' && roles.indexOf(role) === -1);
    });
  }
  document.querySelectorAll('.role-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyRoleFilter(this.dataset.role);
    });
  });

  /* ── Scroll animations (Intersection Observer) ── */
  function observeFadeIn() {
    var els = document.querySelectorAll('.fade-in');
    els.forEach(function (el, i) {
      el.style.setProperty('--fade-delay', (i * 0.08) + 's');
    });
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      els.forEach(function (el) { observer.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add('visible'); });
    }
  }

  /* ── Init ── */
  applyLang(currentLang);
  observeFadeIn();
  updateClock();
  clockTimer = setInterval(updateClock, 20000);

  /* ── Photo lightbox ── */
  var photo = document.querySelector('.profile-photo img');
  if (photo) {
    photo.style.cursor = 'pointer';
    photo.addEventListener('click', function () {
      var overlay = document.createElement('div');
      overlay.className = 'photo-lightbox';
      var img = document.createElement('img');
      img.src = this.src;
      img.alt = this.alt;
      overlay.appendChild(img);
      overlay.addEventListener('click', function () { this.remove(); });
      document.body.appendChild(overlay);
    });
  }
})();
