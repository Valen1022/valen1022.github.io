// Renders project cards from window.PROJECTS into #project-list.
// data-mode="featured" shows only featured projects (main page); anything else shows all (projects page).
// "See more" opens the full case study in a panel directly under the row of the clicked card.
(function () {
  var list = document.getElementById('project-list');
  var all = window.PROJECTS || [];
  if (!list || !all.length) return;

  var items =
    list.dataset.mode === 'featured'
      ? all.filter(function (p) {
          return p.featured;
        })
      : all;
  var icon = function (id) {
    return '<svg class="ico" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  };

  function chips(arr) {
    return (
      '<div class="chips">' +
      arr
        .map(function (t) {
          return '<span class="chip">' + t + '</span>';
        })
        .join('') +
      '</div>'
    );
  }

  function block(s) {
    var body = s.list
      ? '<ul class="dots">' +
        s.list
          .map(function (i) {
            return '<li>' + i + '</li>';
          })
          .join('') +
        '</ul>'
      : '<p>' + s.text + '</p>';
    return (
      '<div class="case__block' + (s.wide ? ' case__block--wide' : '') + '"><h4>' + s.title + '</h4>' + body + '</div>'
    );
  }

  function card(p) {
    var h = '<article class="pcard" id="project-' + p.id + '" data-id="' + p.id + '">';
    h +=
      '<div class="pcard__media' +
      (p.image ? (p.fit === 'contain' ? ' pcard__media--contain' : '') : ' ph ph--' + p.kind) +
      '">';
    if (p.image) h += '<img src="' + p.image + '" alt="" loading="lazy">';
    else h += icon(p.kind === 'web' ? 'code' : 'chart');
    h += '<span class="pill pill--tr pill--dark">' + p.category + '</span>';
    h += '<span class="pill pill--bl pill--teal">' + p.stack + '</span>';
    h += '</div>';
    h += '<div class="pcard__body">';
    h +=
      '<p class="pcard__loc">' +
      icon('code') +
      '<span>' +
      p.tools.slice(0, 4).join(' · ') +
      (p.tools.length > 4 ? ' · +' + (p.tools.length - 4) : '') +
      '</span></p>';
    h += '<h3 class="pcard__title">' + p.title + '</h3>';
    h += '<p class="pcard__text">' + p.summary + '</p>';
    h +=
      '<div class="pcard__row"><span class="pcard__by"><i class="avatar">VO</i>' +
      p.by +
      '</span><span class="pcard__date">' +
      icon('cal') +
      p.date +
      '</span></div>';
    h += '<div class="pcard__foot">';
    h +=
      '<button class="btn btn--solid btn--sm btn--toggle" type="button" aria-expanded="false" aria-controls="panel-' +
      p.id +
      '"><span>See more</span></button>';
    h +=
      '<a class="btn btn--ghost btn--sm" href="' +
      p.github +
      '" data-repo="' +
      p.id +
      '">' +
      icon('github') +
      'GitHub</a>';
    h += '</div></div></article>';
    return h;
  }

  // "Project photos": up to 6 slots. Photos come from the optional gallery field of the project (js/projects-data.js);
  // without it, three empty photo areas show the file names to use: assets/projects/<id>-1.jpg, -2.jpg, -3.jpg.
  function gallery(p) {
    var g =
      p.gallery && p.gallery.length
        ? p.gallery
        : [1, 2, 3].map(function (n) {
            return { src: 'assets/projects/' + p.id + '-' + n + '.jpg', alt: p.title + ' photo ' + n, caption: '' };
          });
    var h = '<div class="case__block case__block--wide case__photos"><h4>Project photos</h4><div class="gallery">';
    g.slice(0, 6).forEach(function (m) {
      h +=
        '<figure><button class="slot" type="button" data-lightbox="' +
        m.src +
        '" data-alt="' +
        m.alt +
        '"' +
        (m.caption ? ' data-caption="' + m.caption + '"' : '') +
        '>';
      h += '<img src="' + m.src + '" alt="' + m.alt + '" loading="lazy">';
      h +=
        '<span class="slot__hint">' +
        icon('camera') +
        '<span>Photo area</span><small>' +
        m.src +
        '</small></span></button>';
      if (m.caption) h += '<figcaption class="g-cap">' + m.caption + '</figcaption>';
      h += '</figure>';
    });
    return h + '</div></div>';
  }

  function panel(p) {
    var h = '<section class="panel" id="panel-' + p.id + '" aria-label="' + p.title + ' case study">';
    h +=
      '<div class="panel__head"><div><span class="mono">' +
      p.category +
      ' · ' +
      p.date +
      '</span><h3>' +
      p.title +
      '</h3></div>';
    h += '<button class="btn btn--ghost btn--sm panel__close" type="button">Close ✕</button></div>';
    h += '<div class="case__details">';
    h += p.sections.map(block).join('');
    if (p.skills)
      h += '<div class="case__block case__block--wide"><h4>Skills demonstrated</h4>' + chips(p.skills) + '</div>';
    if (p.links)
      h +=
        '<div class="case__block case__block--wide">' +
        p.links
          .map(function (l) {
            return '<p><a href="' + l.url + '">' + l.label + ' ↗</a></p>';
          })
          .join('') +
        '</div>';
    h += gallery(p);
    if (p.media)
      h +=
        '<div class="case__media">' +
        p.media
          .map(function (m) {
            return '<figure><img src="' + m.src + '" alt="' + m.alt + '" loading="lazy"></figure>';
          })
          .join('') +
        '</div>';
    h += '</div></section>';
    return h;
  }

  list.innerHTML = items.map(card).join('');

  var openId = null;
  var openPanel = null;

  function cols() {
    return Math.max(1, getComputedStyle(list).gridTemplateColumns.split(' ').length);
  }

  function place() {
    if (!openPanel) return;
    var cards = Array.prototype.slice.call(list.querySelectorAll('.pcard'));
    var idx = cards.findIndex(function (c) {
      return c.dataset.id === openId;
    });
    var rowEnd = Math.min(cards.length - 1, (Math.floor(idx / cols()) + 1) * cols() - 1);
    cards[rowEnd].after(openPanel);
  }

  function closeAll() {
    if (openPanel) openPanel.remove();
    list.querySelectorAll('.pcard.is-open').forEach(function (c) {
      c.classList.remove('is-open');
      var b = c.querySelector('.btn--toggle');
      b.setAttribute('aria-expanded', 'false');
      b.firstChild.textContent = 'See more';
    });
    openId = null;
    openPanel = null;
  }

  function open(id) {
    var p = items.filter(function (x) {
      return x.id === id;
    })[0];
    var c = list.querySelector('.pcard[data-id="' + id + '"]');
    closeAll();
    var tmp = document.createElement('div');
    tmp.innerHTML = panel(p);
    openPanel = tmp.firstChild;
    if (window.initSlots) window.initSlots(openPanel);
    openId = id;
    c.classList.add('is-open');
    var b = c.querySelector('.btn--toggle');
    b.setAttribute('aria-expanded', 'true');
    b.firstChild.textContent = 'See less';
    place();
    openPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  list.addEventListener('click', function (e) {
    var t = e.target.closest('.btn--toggle');
    if (t) {
      var id = t.closest('.pcard').dataset.id;
      if (openId === id) closeAll();
      else open(id);
      return;
    }
    if (e.target.closest('.panel__close')) closeAll();
  });

  window.addEventListener('resize', place);
})();
