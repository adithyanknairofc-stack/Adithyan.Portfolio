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
  document.getElementById('pageTitle').textContent = `${project.title} | Adityan K Nair`;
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
