/**
 * project.js
 * Reads the ?id= URL parameter, finds the matching project from PROJECTS data,
 * and populates the project detail page.
 */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id');

  if (!projectId || typeof PROJECTS === 'undefined') {
    showNotFound();
    return;
  }

  const project = PROJECTS.find(p => p.id === projectId);

  if (!project) {
    showNotFound();
    return;
  }

  // ?id=project-8&sp=3 -> detail page of one personal project
  const spParam = params.get('sp');
  if (spParam !== null && project.subprojects) {
    const idx = parseInt(spParam, 10) - 1;
    const sub = project.subprojects[idx];
    if (!sub) {
      showNotFound();
      return;
    }
    renderSubprojectDetail(project, sub, idx);
    return;
  }

  renderProject(project);
});

function renderProject(project) {
  // Update page title
  document.getElementById('pageTitle').textContent = `${project.title} | Adithyan K Nair`;
  document.querySelector('meta[name="description"]').setAttribute(
    'content',
    `${project.title} - ${project.overview.slice(0, 150)}...`
  );

  // Title
  document.getElementById('projectTitle').textContent = project.title;

  // Badges
  const badgesEl = document.getElementById('projectBadges');
  project.badges.forEach(badge => {
    const span = document.createElement('span');
    span.className = 'work__badge';
    span.textContent = badge;
    badgesEl.appendChild(span);
  });

  // Photos Gallery
  const galleryEl = document.getElementById('projectGallery');
  if (project.photos && project.photos.length > 0) {
    project.photos.forEach(photoPath => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'project-detail__gallery-item';

      const img = document.createElement('img');
      img.src = photoPath;
      img.alt = project.title;
      img.className = 'project-detail__gallery-img';

      itemDiv.appendChild(img);
      galleryEl.appendChild(itemDiv);
    });
  } else {
    galleryEl.style.display = 'none';
  }


  // Overview
  document.getElementById('projectOverview').textContent = project.overview;

  // Features
  const featuresEl = document.getElementById('projectFeatures');
  if (project.features && project.features.length > 0) {
    project.features.forEach(feature => {
      const li = document.createElement('li');
      li.textContent = feature;
      featuresEl.appendChild(li);
    });
  } else {
    document.getElementById('featuresBlock').style.display = 'none';
  }

  // Sub-projects (used by "My Personal Projects") -> card grid like "My Works"
  if (project.subprojects && project.subprojects.length > 0) {
    renderSubprojectGrid(project);
  }

  initLightbox();
}

// Badges for a personal project card: MCU first, then its main tech (max 4, no duplicates)
function subprojectBadges(sub) {
  const list = [];
  [sub.mcu, ...(sub.tech || [])].forEach(b => {
    if (!b) return;
    const lb = b.toLowerCase();
    // skip near-duplicates such as "ESP8266" vs "ESP8266 NodeMCU" (keep the more descriptive one)
    const dup = list.findIndex(x => x.toLowerCase().includes(lb) || lb.includes(x.toLowerCase()));
    if (dup === -1) list.push(b);
    else if (b.length > list[dup].length) list[dup] = b;
  });
  return list.slice(0, 4);
}

function renderSubprojectGrid(project) {
  const wrap = document.getElementById('subprojects');
  if (!wrap) return;
  wrap.hidden = false;

  const heading = document.createElement('h2');
  heading.className = 'project-detail__block-title subprojects__heading';
  heading.textContent = `Projects (${project.subprojects.length})`;
  wrap.appendChild(heading);

  const grid = document.createElement('div');
  grid.className = 'works subprojects__grid';

  project.subprojects.forEach((sub, i) => {
    const cover = sub.photos && sub.photos[0] ? sub.photos[0].src : project.image;
    const article = document.createElement('article');
    article.className = 'work reveal';
    article.style.transitionDelay = `${(i % 3) * 0.08}s`;

    const link = document.createElement('a');
    link.className = 'work__link-box';
    link.href = `./project.html?id=${encodeURIComponent(project.id)}&sp=${i + 1}`;
    link.title = `View ${sub.title}`;

    const box = document.createElement('div');
    box.className = 'work__box';

    const imgBox = document.createElement('span');
    imgBox.className = 'work__img-box';
    const img = document.createElement('img');
    img.src = cover;
    img.alt = sub.title;
    img.loading = 'lazy';
    img.decoding = 'async';
    imgBox.appendChild(img);
    if (sub.tag) {
      const tag = document.createElement('span');
      tag.className = 'subproject__card-tag';
      tag.textContent = sub.tag;
      imgBox.appendChild(tag);
    }

    const title = document.createElement('h3');
    title.className = 'work__title';
    title.textContent = sub.title;

    const badges = document.createElement('span');
    badges.className = 'work__badges';
    subprojectBadges(sub).forEach(b => {
      const s = document.createElement('span');
      s.className = 'work__badge';
      s.textContent = b;
      badges.appendChild(s);
    });

    box.append(imgBox, title, badges);
    link.appendChild(box);
    article.appendChild(link);
    grid.appendChild(article);
  });

  wrap.appendChild(grid);
  observeReveals(wrap);
}

function renderSubprojectDetail(parent, sub, idx) {
  const parentUrl = `./project.html?id=${encodeURIComponent(parent.id)}`;
  document.getElementById('pageTitle').textContent = `${sub.title} | Adithyan K Nair`;
  const firstPara = (sub.description && sub.description[0]) || `${sub.title} using ${sub.mcu || ''}`;
  document.querySelector('meta[name="description"]').setAttribute('content', firstPara.slice(0, 155));

  // Back links point to the personal projects grid
  const back = document.getElementById('backLink');
  if (back) {
    back.href = parentUrl;
    back.textContent = '← Back to Personal Projects';
  }
  document.querySelectorAll('.project-detail__back-btn').forEach(b => {
    b.href = parentUrl;
    b.textContent = '← Back to Personal Projects';
  });

  // Title + meta line + badges
  document.getElementById('projectTitle').textContent = sub.title;
  const header = document.querySelector('.project-detail__header');
  const meta = document.createElement('div');
  meta.className = 'subproject__meta subproject__meta--detail';
  if (sub.mcu) {
    const m = document.createElement('span');
    m.className = 'subproject__mcu';
    m.textContent = `using ${sub.mcu}`;
    meta.appendChild(m);
  }
  if (sub.tag) {
    const t = document.createElement('span');
    t.className = 'subproject__tag';
    t.textContent = sub.tag;
    meta.appendChild(t);
  }
  header.insertBefore(meta, document.getElementById('projectBadges'));

  const badgesEl = document.getElementById('projectBadges');
  subprojectBadges(sub).forEach(b => {
    const s = document.createElement('span');
    s.className = 'work__badge';
    s.textContent = b;
    badgesEl.appendChild(s);
  });

  // Gallery with captions
  const galleryEl = document.getElementById('projectGallery');
  (sub.photos || []).forEach((ph, i) => {
    const fig = document.createElement('figure');
    fig.className = 'project-detail__gallery-item project-detail__gallery-item--captioned';
    const img = document.createElement('img');
    img.src = ph.src;
    img.alt = ph.caption || sub.title;
    img.className = 'project-detail__gallery-img' + (i === 0 ? ' project-detail__gallery-img--cover' : '');
    fig.appendChild(img);
    if (ph.caption) {
      const cap = document.createElement('figcaption');
      cap.textContent = ph.caption;
      fig.appendChild(cap);
    }
    galleryEl.appendChild(fig);
  });
  if (!sub.photos || sub.photos.length === 0) galleryEl.style.display = 'none';
  if (sub.photos && sub.photos.length === 1) galleryEl.classList.add('project-detail__gallery--single');

  // Overview (description paragraphs)
  const overviewEl = document.getElementById('projectOverview');
  if (sub.description && sub.description.length) {
    overviewEl.textContent = sub.description[0];
    sub.description.slice(1).forEach(par => {
      const p = document.createElement('p');
      p.className = 'project-detail__text';
      p.style.marginTop = '1.6rem';
      p.textContent = par;
      overviewEl.after(p);
    });
  } else {
    overviewEl.closest('.project-detail__block').style.display = 'none';
  }

  // Replace "Key Features" with the tech used
  const featuresBlock = document.getElementById('featuresBlock');
  if (sub.tech && sub.tech.length) {
    featuresBlock.querySelector('.project-detail__block-title').textContent = 'Components & Tools';
    const list = document.getElementById('projectFeatures');
    const chips = document.createElement('div');
    chips.className = 'project-detail__tech-grid';
    sub.tech.forEach(t => {
      const c = document.createElement('span');
      c.className = 'project-detail__tech-chip';
      c.textContent = t;
      chips.appendChild(c);
    });
    list.replaceWith(chips);
  } else {
    featuresBlock.style.display = 'none';
  }

  // Previous / next personal project
  const all = parent.subprojects;
  const nav = document.createElement('nav');
  nav.className = 'subproject-nav';
  const mk = (i, dir) => {
    const a = document.createElement('a');
    a.className = `subproject-nav__link subproject-nav__link--${dir}`;
    a.href = `${parentUrl}&sp=${i + 1}`;
    a.innerHTML = `<span class="subproject-nav__label">${dir === 'prev' ? '← Previous' : 'Next →'}</span>`;
    const t = document.createElement('span');
    t.className = 'subproject-nav__title';
    t.textContent = all[i].title;
    a.appendChild(t);
    return a;
  };
  nav.appendChild(mk((idx - 1 + all.length) % all.length, 'prev'));
  nav.appendChild(mk((idx + 1) % all.length, 'next'));
  document.querySelector('.project-detail__footer').before(nav);

  initLightbox();
}

function observeReveals(scope) {
  const els = scope.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px' });
  els.forEach(el => io.observe(el));
}

// Click any project image to view it full-size
function initLightbox() {
  const imgs = document.querySelectorAll('.project-detail__gallery-img, .js-zoomable');
  if (!imgs.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = `
    <button type="button" class="lightbox__close" aria-label="Close">&times;</button>
    <figure class="lightbox__figure">
      <img class="lightbox__img" alt="">
      <figcaption class="lightbox__caption"></figcaption>
    </figure>`;
  document.body.appendChild(box);
  const bigImg = box.querySelector('.lightbox__img');
  const cap = box.querySelector('.lightbox__caption');

  const close = () => {
    box.classList.remove('show');
    document.body.style.overflow = '';
  };
  imgs.forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      bigImg.src = img.currentSrc || img.src;
      bigImg.alt = img.alt;
      cap.textContent = img.alt;
      box.classList.add('show');
      document.body.style.overflow = 'hidden';
    });
  });
  box.addEventListener('click', e => {
    if (e.target !== bigImg) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
}

function showNotFound() {
  const detail = document.querySelector('.project-detail');
  detail.innerHTML = `
    <div style="text-align:center; padding: 10rem 0;">
      <h1 style="font-size: 4rem; font-weight: 800; color: #00FF94; margin-bottom: 2rem;">Project Not Found</h1>
      <p style="font-size: 1.6rem; color: #c0c0c0; margin-bottom: 4rem;">
        The project you're looking for doesn't exist or may have been moved.
      </p>
      <a href="./index.html#works" style="
        display: inline-flex;
        border-radius: 15px;
        text-decoration: none;
        background-color: #37AE7C;
        padding: 1.2rem 2rem;
        font-weight: 700;
        color: white;
        font-size: 1.4rem;
      ">← Back to Works</a>
    </div>
  `;
}

// Animated Sine Wave Favicon
function initAnimatedFavicon() {
  const existingFavicons = document.querySelectorAll("link[rel='icon'], link[rel='shortcut icon']");
  existingFavicons.forEach(el => el.parentNode.removeChild(el));

  const faviconLink = document.createElement('link');
  faviconLink.rel = 'icon';
  faviconLink.type = 'image/png';
  document.head.appendChild(faviconLink);

  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');

  let angle = 0;

  function draw() {
    ctx.clearRect(0, 0, 32, 32);

    ctx.strokeStyle = '#00FF94'; // Theme green
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    for (let x = 0; x <= 32; x++) {
      const waveAngle = angle + (x / 32) * Math.PI * 2;
      const y = 16 + Math.sin(waveAngle) * 7;
      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

    faviconLink.href = canvas.toDataURL('image/png');
    angle += 0.08;
    requestAnimationFrame(draw);
  }

  draw();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAnimatedFavicon);
} else {
  initAnimatedFavicon();
}
