// Mobile menu, active-section highlight, sideways card sliders, photo slots, lightbox and CV download.
(function () {
  // ---- CV download. The file path (or a full URL) used by every "Download CV" button.
  // If it is set to '#', the buttons only show a small "coming soon" message.
  var CV_URL = 'assets/Valen-CV.pdf';

  var toastTimer;
  function toast(text) {
    var t = document.querySelector('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.hidden = true;
    }, 2600);
  }
  var cvLinks = document.querySelectorAll('[data-cv]');
  cvLinks.forEach(function (a) {
    if (CV_URL && CV_URL !== '#') {
      a.setAttribute('href', CV_URL);
      if (!/^https?:/i.test(CV_URL)) a.setAttribute('download', '');
      else {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      }
    } else {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        toast('CV link coming soon');
      });
    }
  });

  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]:not(.nav__cta)'));
  var map = {};
  links.forEach(function (a) {
    map[a.getAttribute('href').slice(1)] = a;
  });
  // The nav only has Home and Let's talk, so every section except Contact lights up Home.
  var alias = {
    about: 'home',
    skills: 'home',
    projects: 'home',
    work: 'home',
    involvement: 'home',
    writing: 'home',
    certificates: 'home'
  };

  if (links.length) {
    var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
    var ticking = false;
    var mark = function () {
      ticking = false;
      var line = window.innerHeight * 0.45;
      var current = null;
      sections.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) current = s;
      });
      links.forEach(function (a) {
        a.classList.remove('is-active');
      });
      if (current) {
        var id = alias[current.id] || current.id;
        if (map[id]) map[id].classList.add('is-active');
      }
    };
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(mark);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', mark);
    mark();
  }

  // ---- Photo slots: an empty dashed area until the image file exists; then the photo fills it.
  // Used by the project galleries and the certificate gallery. Slots added later call window.initSlots(root).
  function initSlot(slot) {
    var img = slot.querySelector('img');
    if (!img || slot.dataset.ready) return;
    slot.dataset.ready = '1';
    function ok() {
      slot.classList.add('is-loaded');
      slot.classList.remove('is-missing');
    }
    function bad() {
      slot.classList.add('is-missing');
      slot.classList.remove('is-loaded');
      slot.removeAttribute('data-lightbox');
    }
    if (img.complete) {
      if (img.naturalWidth > 0) ok();
      else bad();
    } else {
      img.addEventListener('load', ok, { once: true });
      img.addEventListener('error', bad, { once: true });
    }
  }
  window.initSlots = function (root) {
    (root || document).querySelectorAll('.slot').forEach(initSlot);
  };
  window.initSlots(document);

  // ---- Lightbox: any element with data-lightbox="image path" opens a full-size view; Esc or a click closes it.
  var box = null,
    lastFocus = null;
  function closeBox() {
    if (!box) return;
    box.remove();
    box = null;
    document.removeEventListener('keydown', onKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onKey(e) {
    if (e.key === 'Escape') closeBox();
  }
  function openBox(src, alt, caption) {
    closeBox();
    box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', alt || 'Photo');
    var fig = document.createElement('figure');
    var im = document.createElement('img');
    im.src = src;
    im.alt = alt || '';
    fig.appendChild(im);
    if (caption) {
      var cap = document.createElement('figcaption');
      cap.textContent = caption;
      fig.appendChild(cap);
    }
    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'lightbox__close';
    x.setAttribute('aria-label', 'Close');
    x.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-x"/></svg>';
    box.appendChild(fig);
    box.appendChild(x);
    box.addEventListener('click', function (e) {
      if (e.target !== im) closeBox();
    });
    document.body.appendChild(box);
    document.addEventListener('keydown', onKey);
    x.focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lightbox]');
    if (!t) return;
    e.preventDefault();
    lastFocus = t;
    openBox(t.getAttribute('data-lightbox'), t.getAttribute('data-alt'), t.getAttribute('data-caption'));
  });

  // Sliders: arrows appear only when the cards overflow (more than fit in one row).
  document.querySelectorAll('[data-slider]').forEach(function (root) {
    var track = root.querySelector('.slider__track');
    var nav = root.querySelector('.slider__nav');
    var prev = root.querySelector('[data-dir="-1"]');
    var next = root.querySelector('[data-dir="1"]');
    if (!track || !nav) return;

    function step() {
      var card = track.querySelector('.pcard');
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return card ? card.getBoundingClientRect().width + gap : track.clientWidth;
    }
    function update() {
      var overflow = track.scrollWidth - track.clientWidth > 4;
      nav.hidden = !overflow;
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
    }
    prev.addEventListener('click', function () {
      track.scrollBy({ left: -step(), behavior: 'smooth' });
    });
    next.addEventListener('click', function () {
      track.scrollBy({ left: step(), behavior: 'smooth' });
    });
    track.addEventListener('scroll', update, { passive: true });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        track.scrollBy({ left: step(), behavior: 'smooth' });
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        track.scrollBy({ left: -step(), behavior: 'smooth' });
      }
    });
    window.addEventListener('resize', update);
    update();
  });

  // Photo areas in Work: if the image file does not exist yet, show the empty photo area instead of a broken image.
  document.querySelectorAll('.job__photo').forEach(function (fig) {
    var img = fig.querySelector('img');
    if (!img) return;
    function empty() {
      fig.classList.add('is-empty');
      fig.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-camera"/></svg><span>Photo area</span>';
    }
    if (img.complete && img.naturalWidth === 0) empty();
    else img.addEventListener('error', empty, { once: true });
  });
})();

// Floating "back to top" button (round, bottom right, always visible)
(function () {
  var b = document.createElement('button');
  b.type = 'button';
  b.className = 'totop';
  b.setAttribute('aria-label', 'Back to top');
  b.innerHTML =
    '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5"/></svg>';
  b.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(b);
})();
