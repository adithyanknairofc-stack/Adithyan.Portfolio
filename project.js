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

  // Sub-projects (used by "My Personal Projects")
  if (project.subprojects && project.subprojects.length > 0) {
    renderSubprojects(project.subprojects);
  }

  initLightbox();
}

function renderSubprojects(subprojects) {
  const wrap = document.getElementById('subprojects');
  if (!wrap) return;
  wrap.hidden = false;

  // Quick-jump index
  const index = document.createElement('nav');
  index.className = 'subprojects__index';
  index.setAttribute('aria-label', 'Personal projects');

  subprojects.forEach((sp, i) => {
    const id = `sp-${i + 1}`;
    const num = String(i + 1).padStart(2, '0');

    const jump = document.createElement('a');
    jump.href = `#${id}`;
    jump.className = 'subprojects__index-link';
    jump.innerHTML = `<span class="subprojects__index-num">${num}</span>`;
    jump.appendChild(document.createTextNode(sp.title));
    index.appendChild(jump);

    const card = document.createElement('article');
    card.className = 'subproject reveal';
    card.id = id;

    const head = document.createElement('header');
    head.className = 'subproject__head';
    head.innerHTML = `
      <span class="subproject__num">${num}</span>
      <div>
        <h3 class="subproject__title"></h3>
        <div class="subproject__meta"></div>
      </div>`;
    head.querySelector('.subproject__title').textContent = sp.title;
    const meta = head.querySelector('.subproject__meta');
    if (sp.mcu) {
      const m = document.createElement('span');
      m.className = 'subproject__mcu';
      m.textContent = `using ${sp.mcu}`;
      meta.appendChild(m);
    }
    if (sp.tag) {
      const t = document.createElement('span');
      t.className = 'subproject__tag';
      t.textContent = sp.tag;
      meta.appendChild(t);
    }
    card.appendChild(head);

    if (sp.photos && sp.photos.length) {
      const gallery = document.createElement('div');
      gallery.className = `subproject__gallery subproject__gallery--${Math.min(sp.photos.length, 4)}`;
      sp.photos.forEach((ph, pIdx) => {
        const fig = document.createElement('figure');
        fig.className = 'subproject__figure' + (pIdx === 0 ? ' subproject__figure--main' : '');
        const img = document.createElement('img');
        img.src = ph.src;
        img.alt = ph.caption || sp.title;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.className = 'subproject__img js-zoomable';
        fig.appendChild(img);
        if (ph.caption) {
          const cap = document.createElement('figcaption');
          cap.textContent = ph.caption;
          fig.appendChild(cap);
        }
        gallery.appendChild(fig);
      });
      card.appendChild(gallery);
    }

    (sp.description || []).forEach(par => {
      const p = document.createElement('p');
      p.className = 'project-detail__text subproject__text';
      p.textContent = par;
      card.appendChild(p);
    });

    if (sp.tech && sp.tech.length) {
      const chips = document.createElement('div');
      chips.className = 'project-detail__tech-grid subproject__chips';
      sp.tech.forEach(t => {
        const c = document.createElement('span');
        c.className = 'project-detail__tech-chip';
        c.textContent = t;
        chips.appendChild(c);
      });
      card.appendChild(chips);
    }

    wrap.appendChild(card);
  });

  wrap.prepend(index);

  // Scroll-reveal
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -80px 0px' })
    : null;
  wrap.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('is-visible'));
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
