
const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 500);
});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


// MATHEMATICAL HERO VISUAL

const canvas = document.getElementById("heroCanvas");
const ctx = canvas.getContext("2d");

let width;
let height;
let animationFrame;
let rotation = 0;

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  width = rect.width;
  height = rect.height;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function project3D(x, y, z) {
  const perspective = 550;
  const scale = perspective / (perspective + z);

  return {
    x: width / 2 + x * scale,
    y: height / 2 + y * scale
  };
}

function draw() {
  ctx.clearRect(0, 0, width, height);

  const points = [];
  const rings = 14;
  const segments = 100;

  for (let i = 0; i <= rings; i++) {
    const ring = [];
    const phi = (i / rings) * Math.PI;

    for (let j = 0; j <= segments; j++) {
      const theta = (j / segments) * Math.PI * 2;

      let x = 150 * Math.sin(phi) * Math.cos(theta);
      let y = 150 * Math.cos(phi);
      let z = 150 * Math.sin(phi) * Math.sin(theta);

      const cos = Math.cos(rotation);
      const sin = Math.sin(rotation);

      const rx = x * cos - z * sin;
      const rz = x * sin + z * cos;

      ring.push(project3D(rx, y, rz));
    }

    points.push(ring);
  }

  ctx.lineWidth = .7;
  ctx.strokeStyle = "rgba(164,154,255,.5)";

  points.forEach(ring => {
    ctx.beginPath();

    ring.forEach((point, index) => {
      if (index === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    });

    ctx.stroke();
  });

  for (let j = 0; j <= segments; j += 5) {
    ctx.beginPath();

    points.forEach((ring, index) => {
      const point = ring[j];

      if (index === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    });

    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(width / 2, height / 2, 3, 0, Math.PI * 2);
  ctx.fillStyle = "#a49aff";
  ctx.fill();

  if (!reduceMotion) {
    rotation += .003;
    animationFrame = requestAnimationFrame(draw);
  }
}

resizeCanvas();
draw();

window.addEventListener("resize", () => {
  resizeCanvas();

  if (!reduceMotion) {
    cancelAnimationFrame(animationFrame);
    draw();
  }
});


// REVEAL ELEMENTS

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: .12
});

document.querySelectorAll(
  ".project-card, .math-card, .research-item, .timeline-item, .additional-card"
).forEach(element => {
  element.classList.add("reveal");
  observer.observe(element);
});
