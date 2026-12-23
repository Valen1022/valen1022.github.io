/* Certificate gallery.
   HOW TO ADD A PHOTO: save the certificate image into assets/certs/ using the file name in the "file" field below
   (any .jpg or .png works: just change the extension here too). Until the file exists the tile shows an empty "Add certificate photo" area.
   HOW TO ADD A CERTIFICATE: copy one line and edit it.
   group: "course" | "volunteer" | "org"   (decides the filter tab) */
window.CERTS = [
  /* Courses */
  { group: 'course', title: 'Data Analyst Python Track', issuer: 'DQLab Academy', date: 'Aug 2025', file: 'course-dqlab-data-analyst-python.jpg' },
  { group: 'course', title: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy', date: 'Jul 2025', file: 'course-cisco-data-analytics-essentials.jpg' },
  { group: 'course', title: 'Data Analytics Bootcamp', issuer: 'Certificate of completion', date: '', file: 'course-data-analytics-bootcamp.jpg' },
  { group: 'course', title: 'Introduction to Data Analytics', issuer: 'RevoU, 1-week mini course', date: '18 Jul 2025', file: 'course-revou-intro-data-analytics.jpg' },
  { group: 'course', title: 'Getting Started with Microsoft Excel', issuer: 'Coursera Project Network', date: 'Jul 2025', file: 'course-coursera-getting-started-excel.jpg' },
  { group: 'course', title: 'Introduction to Data Analysis using Microsoft Excel', issuer: 'Coursera Project Network', date: 'Jul 2025', file: 'course-coursera-data-analysis-excel.jpg' },
  { group: 'course', title: 'Business Analysis and Process Management', issuer: 'Coursera Project Network', date: 'Jul 2025', file: 'course-coursera-business-analysis.jpg' },

  /* Volunteer */
  { group: 'volunteer', title: 'Certificate of Appreciation', issuer: 'Teens Educ, Research and Copywriter Team', date: '2023 - 2024', file: 'volunteer-teens-educ.jpg' },
  { group: 'volunteer', title: 'Volunteer, Content Writer Division', issuer: 'Mathematicalsolving (MathSolv)', date: '10 Feb 2024', file: 'volunteer-mathsolv.jpg' },

  /* Organizational programs (DPM FTI UNTAR 2024-2025) */
  { group: 'org', title: 'Vice Coordinator of Budgeting and Controlling', issuer: 'DPM FTI UNTAR, period 2024-2025', date: '2024 - 2025', file: 'org-dpm-vice-coordinator.jpg' },
  { group: 'org', title: 'FORLEMA', issuer: 'DPM FTI UNTAR', date: 'Jul 2025', file: 'org-forlema.jpg' },
  { group: 'org', title: 'External Leadership Training', issuer: 'DPM FTI UNTAR', date: 'Feb 2025', file: 'org-external-leadership-training.jpg' },
  { group: 'org', title: 'Legislative Training', issuer: 'DPM FTI UNTAR', date: 'Dec 2024', file: 'org-legislative-training.jpg' },
  { group: 'org', title: 'FTI Open House 2024', issuer: 'DPM FTI UNTAR', date: 'Oct 2024', file: 'org-fti-open-house.jpg' },
  { group: 'org', title: 'RAKERMA 2024', issuer: 'DPM FTI UNTAR', date: 'Sep 2024', file: 'org-rakerma.jpg' },
  { group: 'org', title: 'PMB FTI 2024', issuer: 'DPM FTI UNTAR', date: 'Aug 2024', file: 'org-pmb-fti.jpg' },
  { group: 'org', title: 'Comparative Study', issuer: 'DPM FTI UNTAR', date: 'Apr 2024', file: 'org-comparative-study.jpg' },
  { group: 'org', title: 'CARITAS 2024', issuer: 'DPM FTI UNTAR', date: 'Mar 2024', file: 'org-caritas.jpg' }
];

(function () {
  var grid = document.getElementById('cert-gallery');
  var tabs = document.getElementById('cert-tabs');
  var all = window.CERTS || [];
  if (!grid || !all.length) return;

  var DIR = 'assets/certs/';
  var groups = [
    { id: 'all', label: 'All' },
    { id: 'course', label: 'Courses' },
    { id: 'volunteer', label: 'Volunteer' },
    { id: 'org', label: 'Organizational programs' }
  ];
  var icon = function (id) {
    return '<svg class="ico" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  };
  var esc = function (s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  };

  function tile(c) {
    var src = DIR + c.file;
    var caption = c.title + ' | ' + c.issuer + (c.date ? ' | ' + c.date : '');
    return (
      '<figure class="cg__item" data-group="' +
      c.group +
      '">' +
      '<button class="slot slot--contain" type="button" data-lightbox="' +
      esc(src) +
      '" data-alt="' +
      esc(c.title) +
      '" data-caption="' +
      esc(caption) +
      '">' +
      '<img src="' +
      esc(src) +
      '" alt="' +
      esc(c.title + ', ' + c.issuer) +
      '" loading="lazy">' +
      '<span class="slot__hint">' +
      icon('award') +
      '<span>Add certificate photo</span><small>' +
      esc(src) +
      '</small></span></button>' +
      '<figcaption><b>' +
      esc(c.title) +
      '</b><span>' +
      esc(c.issuer) +
      '</span>' +
      (c.date ? '<em>' + esc(c.date) + '</em>' : '') +
      '</figcaption></figure>'
    );
  }

  function render(group) {
    var list =
      group === 'all'
        ? all
        : all.filter(function (c) {
            return c.group === group;
          });
    grid.innerHTML = list.map(tile).join('');
    if (window.initSlots) window.initSlots(grid);
    if (tabs)
      tabs.querySelectorAll('.cg-tab').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.group === group));
      });
  }

  if (tabs) {
    tabs.innerHTML = groups
      .map(function (g) {
        var n =
          g.id === 'all'
            ? all.length
            : all.filter(function (c) {
                return c.group === g.id;
              }).length;
        return n ? '<button class="cg-tab" type="button" data-group="' + g.id + '" aria-pressed="false">' + g.label + ' <small>' + n + '</small></button>' : '';
      })
      .join('');
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('.cg-tab');
      if (b) render(b.dataset.group);
    });
  }
  render('all');
})();
