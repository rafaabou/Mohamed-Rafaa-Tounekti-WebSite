(function () {
  'use strict';

  var grid = document.getElementById('projects-grid');
  if (!grid) return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function langCode() {
    var seg = location.pathname.split('/').filter(Boolean)[0];
    return ['pt', 'en', 'fr', 'ar'].indexOf(seg) !== -1 ? seg : 'en';
  }

  fetch('/projects.json')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var locale = langCode() === 'pt' ? 'pt-BR' : langCode() === 'fr' ? 'fr-FR' : langCode() === 'ar' ? 'ar-EG' : 'en-US';
      (data.repos || []).forEach(function (repo) {
        var card = el('article', 'page-card');
        var title = el('h3');
        var link = el('a', null, repo.name);
        link.href = repo.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        title.appendChild(link);
        card.appendChild(title);
        if (repo.description) card.appendChild(el('p', null, repo.description));
        var meta = [];
        if (repo.language) meta.push(repo.language);
        if (repo.stars > 0) meta.push('★ ' + repo.stars);
        if (repo.forks > 0) meta.push('⑂ ' + repo.forks);
        if (repo.updatedAt) {
          try {
            meta.push(new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(repo.updatedAt)));
          } catch (e) { /* keep the raw list without the date */ }
        }
        if (meta.length) card.appendChild(el('p', 'footer-note', meta.join(' · ')));
        grid.appendChild(card);
      });
      if (!data.repos || !data.repos.length) throw new Error('empty');
    })
    .catch(function () {
      var p = el('p');
      var a = el('a', null, 'github.com/rafaabou');
      a.href = 'https://github.com/rafaabou?tab=repositories';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      p.appendChild(document.createTextNode('See the repositories on '));
      p.appendChild(a);
      p.appendChild(document.createTextNode('.'));
      grid.appendChild(p);
    });
})();
