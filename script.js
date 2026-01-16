const typingText = document.querySelector(".typing-text");

if (typingText) {
  const prefix   = "Hello, I'm ";
  const name     = "Abdullah";
  const middle   = " — ";
  const role     = "Web Developer";

  let i = 0;
  let stage = 0;
  let typed = "";

  function typeWriter() {
    if (stage === 0 && i < prefix.length) {
      typed += prefix.charAt(i++);
      typingText.innerHTML = typed;
    } 
    else if (stage === 0) {
      stage = 1; i = 0;
    } 
    else if (stage === 1 && i < name.length) {
      typingText.innerHTML = typed + `<span class="highlight">${name.slice(0, ++i)}</span>`;
    } 
    else if (stage === 1) {
      typed += `<span class="highlight">${name}</span>`;
      stage = 2; i = 0;
    } 
    else if (stage === 2 && i < middle.length) {
      typed += middle.charAt(i++);
      typingText.innerHTML = typed;
    } 
    else if (stage === 2) {
      stage = 3; i = 0;
    } 
    else if (stage === 3 && i < role.length) {
      typingText.innerHTML = typed + `<span class="highlight">${role.slice(0, ++i)}</span>`;
    } 
    else {
      typingText.innerHTML = typed + `<span class="highlight">${role}</span>`;
      return;
    }
    setTimeout(typeWriter, 75);
  }

  setTimeout(typeWriter, 700);
}

const heroBg = document.querySelector(".hero-bg");
if (heroBg) {
  window.addEventListener("scroll", () => {
    heroBg.style.transform = `translateY(${window.scrollY * 0.35}px)`;
  });
}

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

const sections = document.querySelectorAll(".section");

function reveal() {
  const trigger = window.innerHeight * 0.75;
  sections.forEach(sec => {
    if (sec.getBoundingClientRect().top < trigger) {
      sec.querySelectorAll('.section-title, .about-content p, .skill-tag, .contact-card')
        .forEach(el => el.classList.add('animate'));
    }
  });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);
reveal();

const glassContainers = document.querySelectorAll('.container.glass');

const glideObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: "0px 0px -10% 0px"
});

glassContainers.forEach(container => {
  glideObserver.observe(container);
});

function createExplodeEffect(container) {
  const rect = container.getBoundingClientRect();
  if (rect.width < 100 || rect.height < 80) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'explode-canvas';
  canvas.width = rect.width;
  canvas.height = rect.height;
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const particles = [];

  const colors = [
    '#00eaff', '#00f0ff', '#80d4ff', '#a5f0ff',
    '#0095ff', '#d0eaff', '#ffffff88'
  ];

  const particleCount = Math.min(90, Math.floor(rect.width * rect.height / 2200));

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 7 + 3;
      this.vx = (Math.random() - 0.5) * 26;
      this.vy = (Math.random() - 0.5) * 26 - 6;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = 1;
      this.gravity = 0.04;
      this.friction = 0.982;
    }

    update() {
      this.vy += this.gravity;
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= 0.0065;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) particles.push(new Particle());
  for (let i = 0; i < 8; i++) {
    const p = new Particle();
    p.size *= 2.4;
    p.vx *= 0.7;
    p.vy *= 0.7;
    particles.push(p);
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      p.draw();
      if (p.alpha <= 0.02) particles.splice(i, 1);
    }
    if (particles.length > 0) requestAnimationFrame(animate);
    else {
      canvas.remove();
      container.classList.remove('exploding');
    }
  }

  container.classList.add('exploding');
  animate();
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => createExplodeEffect(entry.target), 180);
    }
  });
}, {
  threshold: 0.28,
  rootMargin: '0px 0px -10% 0px'
});

glassContainers.forEach(el => observer.observe(el));

setTimeout(() => {
  glassContainers.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.7) {
      createExplodeEffect(el);
    }
  });
}, 1200);

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
}