const NAV_BAR = document.getElementById('navBar');
const NAV_LIST = document.getElementById('navList');
const HERO_HEADER = document.getElementById('heroHeader');
const HAMBURGER_BTN = document.getElementById('hamburgerBtn');
const NAV_LINKS = Array.from( document.querySelectorAll('.nav__list-link'));
const SERVICE_BOXES = document.querySelectorAll('.technical_expertise-card__box');
const ACTIVE_LINK_CLASS = 'active';
const BREAKPOINT = 576;

let currentServiceBG = null;
let currentActiveLink = document.querySelector('.nav__list-link.active');

// Remove the active state once the breakpoint is reached
const resetActiveState = ()=>{
  NAV_LIST.classList.remove('nav--active');
  document.getElementById('navBar').classList.remove('nav--open');
  Object.assign(NAV_LIST.style, {
    height: null
  });
  Object.assign(document.body.style, {
    overflowY: null
  });
}

//Add padding to the header to make it visible because navbar has a fixed position.
const addPaddingToHeroHeaderFn = () => {
  const NAV_BAR_HEIGHT = NAV_BAR.getBoundingClientRect().height;
  const HEIGHT_IN_REM = NAV_BAR_HEIGHT / 10;

  // Measure only the full-size bar (not the compact one shown while scrolled)
  if (NAV_BAR.classList.contains('nav--compact')) return;

  // If hamburger button is active, do not add padding
  if (NAV_LIST.classList.contains('nav--active')) {
    return;
  }
  Object.assign(HERO_HEADER.style, {
    paddingTop: HEIGHT_IN_REM + 'rem'
  });
}
addPaddingToHeroHeaderFn();
window.addEventListener('resize', ()=>{
  addPaddingToHeroHeaderFn();

  // When the navbar is active and the window is being resized, remove the active state once the breakpoint is reached
  if(window.innerWidth >= BREAKPOINT){
    addPaddingToHeroHeaderFn();
    resetActiveState();
  }
});

// As the user scrolls, the active link should change based on the section currently displayed on the screen.
window.addEventListener('scroll', ()=>{
  const sections = document.querySelectorAll('#heroHeader, #technical_expertise, #works, #learning, #contact');

  // Loop through sections and check if they are visible
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const NAV_BAR_HEIGHT = NAV_BAR.getBoundingClientRect().height;
    if (window.scrollY >= sectionTop - NAV_BAR_HEIGHT) {
      const ID = section.getAttribute('id');
      const LINK = NAV_LINKS.filter(link => {
        return link.href.includes('#'+ID);
      })[0];
      if (!LINK) return;
      currentActiveLink.classList.remove(ACTIVE_LINK_CLASS);
      LINK.classList.add(ACTIVE_LINK_CLASS);
      currentActiveLink = LINK;
    }
  });
});

// Shows & hide navbar on smaller screen
HAMBURGER_BTN.addEventListener('click', ()=>{
  NAV_LIST.classList.toggle('nav--active');
  document.getElementById('navBar').classList.toggle('nav--open', NAV_LIST.classList.contains('nav--active'));
  if (NAV_LIST.classList.contains('nav--active')) {
    Object.assign(document.body.style, {
      overflowY: 'hidden'
    });
    Object.assign(NAV_LIST.style, {
      height: '100vh'
    });
    return;
  }
  Object.assign(NAV_LIST.style, {
    height: 0
  });
  Object.assign(document.body.style, {
    overflowY: null
  });
});

// When navbar link is clicked, reset the active state
NAV_LINKS.forEach(link => {
  link.addEventListener('click', ()=>{
    resetActiveState();
    link.blur();
  })
})

// Handles the hover animation on technical_expertise section
SERVICE_BOXES.forEach(technical_expertise => {
  const moveBG = (x, y) => {
    Object.assign(currentServiceBG.style, {
      left: x + 'px',
      top: y + 'px',
    })
  }
  technical_expertise.addEventListener('mouseenter', (e) => {
    if (currentServiceBG === null) {
      currentServiceBG = technical_expertise.querySelector('.technical_expertise-card__bg');
    }
    moveBG(e.clientX, e.clientY);
  });
  technical_expertise.addEventListener('mousemove', (e) => {
    const LEFT = e.clientX - technical_expertise.getBoundingClientRect().left;
    const TOP = e.clientY - technical_expertise.getBoundingClientRect().top;
    moveBG(LEFT, TOP);
  });
  technical_expertise.addEventListener('mouseleave', () => {
    const IMG_POS = technical_expertise.querySelector('.technical_expertise-card__illustration')
    const LEFT = IMG_POS.offsetLeft + currentServiceBG.getBoundingClientRect().width;
    const TOP = IMG_POS.offsetTop + currentServiceBG.getBoundingClientRect().height;

    moveBG(LEFT, TOP);
    currentServiceBG = null;
  });
});

// Handles smooth scrolling
new SweetScroll({
  trigger: '.nav__list-link, .js-scroll',
  easing: 'easeOutQuint',
  offset: NAV_BAR.getBoundingClientRect().height - 150
});

// Dynamically renders work cards from projects-data.js
const WORKS_GRID = document.getElementById('worksGrid');
if (WORKS_GRID && typeof PROJECTS !== 'undefined') {
  PROJECTS.forEach(project => {
    // Build badges HTML
    const badgesHTML = project.badges
      .map(b => `<span class="work__badge">${b}</span>`)
      .join('');

    // Every card (including "My Personal Projects") now opens its detail page.
    const isPersonal = false;
    const linkHref = isPersonal ? 'javascript:void(0)' : `./project.html?id=${project.id}`;
    const linkTitle = isPersonal ? 'Coming Soon' : `View ${project.title}`;
    const linkClass = isPersonal ? 'work__link-box work__link-box--disabled' : 'work__link-box';
    const clickHandler = isPersonal ? `onclick="openComingSoonModal()"` : '';

    // Build article card
    const article = document.createElement('article');
    article.className = 'work';
    article.innerHTML = `
      <a class="${linkClass}" href="${linkHref}" title="${linkTitle}" ${clickHandler} style="${isPersonal ? 'cursor: default;' : ''}">
        <div class="work__box" style="${isPersonal ? 'cursor: default;' : ''}">
          <span class="work__img-box">
            <img src="${project.cardImage || project.image}" alt="${project.title}"/>
          </span>
          <h3 class="work__title">${project.title}</h3>
          <span class="work__badges">
            ${badgesHTML}
          </span>
        </div>
      </a>
    `;
    WORKS_GRID.appendChild(article);
  });
}

// Custom modal control
const comingSoonModal = document.getElementById('comingSoonModal');
const closeModalBtn = document.getElementById('closeModalBtn');

if (comingSoonModal && closeModalBtn) {
  closeModalBtn.addEventListener('click', () => {
    comingSoonModal.classList.remove('show');
  });

  comingSoonModal.addEventListener('click', (e) => {
    if (e.target === comingSoonModal) {
      comingSoonModal.classList.remove('show');
    }
  });
}

const messageSentModal = document.getElementById('messageSentModal');
const closeMessageSentModalBtn = document.getElementById('closeMessageSentModalBtn');

if (messageSentModal && closeMessageSentModalBtn) {
  closeMessageSentModalBtn.addEventListener('click', () => {
    messageSentModal.classList.remove('show');
  });

  messageSentModal.addEventListener('click', (e) => {
    if (e.target === messageSentModal) {
      messageSentModal.classList.remove('show');
    }
  });
}

window.openComingSoonModal = () => {
  if (comingSoonModal) {
    comingSoonModal.classList.add('show');
  }
};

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
  document.addEventListener('DOMContentLoaded', () => {
    initAnimatedFavicon();
    initContactForm();
  });
} else {
  initAnimatedFavicon();
  initContactForm();
}

let isSubmitting = false;

function initContactForm() {
  const contactForm = document.querySelector('.contact__form');
  if (!contactForm) return;

  // Track submission state
  contactForm.addEventListener('submit', () => {
    isSubmitting = true;
  });

  // Auto-scroll when any input field is focused
  const contactInputs = contactForm.querySelectorAll('input, textarea');
  contactInputs.forEach(input => {
    input.addEventListener('focus', () => {
      const submitBtn = contactForm.querySelector('.contact__submit-btn');
      if (submitBtn) {
        submitBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  // Set the dynamic redirect URL for FormSubmit before the form is submitted
  const nextInput = document.getElementById('formSubmitNext');
  if (nextInput) {
    // Redirects back to the current URL with ?submitted=true query parameter
    nextInput.value = window.location.origin + window.location.pathname + '?submitted=true';
  }

  // Check if we just redirected back after a successful submission
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('submitted')) {
    showSuccessModal();
    // Clear query parameter from the URL bar without reloading, so refreshing doesn't show the modal again
    window.history.replaceState({}, document.title, window.location.pathname);
  }
}

// Prompt user if they attempt to leave/close the page with unsaved form inputs
window.addEventListener('beforeunload', (e) => {
  if (isSubmitting) return;

  const nameVal = document.getElementById('contactNameTxt')?.value.trim();
  const emailVal = document.getElementById('contactEmailTxt')?.value.trim();
  const phoneVal = document.getElementById('contactPhoneTxt')?.value.trim();
  const msgVal = document.getElementById('contactDescriptionTxt')?.value.trim();

  if (nameVal || emailVal || phoneVal || msgVal) {
    e.preventDefault();
    e.returnValue = 'Please fill the form to connect if you forgot.';
    return 'Please fill the form to connect if you forgot.';
  }
});

function showSuccessModal() {
  const modal = document.getElementById('messageSentModal');
  if (modal) {
    modal.classList.add('show');
  }
}

