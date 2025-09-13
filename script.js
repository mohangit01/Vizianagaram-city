// ===== Demographics Chart =====
const ctx = document.getElementById('demographicsChart');
if (ctx) {
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Children (<14)', 'Youth (15-34)', 'Adults (35-59)', 'Seniors (60+)'],
      datasets: [{
        label: 'Population Distribution (%)',
        data: [30, 35, 25, 10],
        backgroundColor: ['#ffdd57','#0077cc','#ff7f50','#32cd32'],
        borderColor: '#000',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      animation: { duration: 1500 },
      scales: {
        y: { beginAtZero: true, max: 100 }
      }
    }
  });
}

// ===== Map Initialization (Leaflet) =====
document.addEventListener("DOMContentLoaded", function () {
  const mapDiv = document.getElementById('map');
  if (mapDiv) {
    const map = L.map('map').setView([18.1161, 83.3958], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    L.marker([18.1161, 83.3958]).addTo(map)
      .bindPopup('<b>Vizianagaram Fort</b>').openPopup();

    L.marker([18.2491, 83.5885]).addTo(map)
      .bindPopup('<b>Thatipudi Reservoir</b>');

    L.marker([18.2533, 83.4292]).addTo(map)
      .bindPopup('<b>Bhogapuram Airport (under construction)</b>');
  }
});

// ===== Collapsible Sections =====
document.addEventListener("DOMContentLoaded", () => {
  const collapsibles = document.querySelectorAll(".collapsible");
  collapsibles.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      const content = btn.nextElementSibling;
      if (content.style.display === "block") {
        content.style.display = "none";
      } else {
        content.style.display = "block";
      }
    });
  });
});

// ===== Gallery Filter =====
function filterGallery(category) {
  let items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    if (category === 'all' || item.classList.contains(category)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// ===== Slideshow =====
let currentIndex = 0;
let images = [];

document.addEventListener("DOMContentLoaded", () => {
  images = Array.from(document.querySelectorAll(".gallery-item img")).map(img => img.src);
});

function openImage(src) {
  currentIndex = images.indexOf(src);
  document.getElementById("slideshow-img").src = src;
  document.getElementById("slideshow").style.display = "flex";
}

function closeSlideshow() {
  document.getElementById("slideshow").style.display = "none";
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  document.getElementById("slideshow-img").src = images[currentIndex];
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  document.getElementById("slideshow-img").src = images[currentIndex];
}

// ===== Keyboard Controls for Slideshow =====
document.addEventListener("keydown", (e) => {
  const slideshow = document.getElementById("slideshow");
  if (slideshow && slideshow.style.display === "flex") {
    if (e.key === "ArrowLeft") prevImage();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "Escape") closeSlideshow();
  }
});

// ===== Auto-Play Slideshow (Optional) =====
let autoPlayInterval;
function toggleAutoPlay() {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval);
    autoPlayInterval = null;
  } else {
    autoPlayInterval = setInterval(nextImage, 3000);
  }
}

// ===== Dark/Light Mode Toggle =====
const toggleBtn = document.querySelector(".toggle-theme");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    toggleBtn.innerText = document.body.classList.contains("light") ? "🌙" : "☀";
  });
}

// ===== Progress Bar Animation =====
function animateProgressBars() {
  const bars = document.querySelectorAll(".progress-bar span");
  bars.forEach(bar => {
    let value = bar.getAttribute("data-value");
    bar.style.width = value + "%";
  });
}
document.addEventListener("DOMContentLoaded", animateProgressBars);

// ===== Active Navigation on Scroll =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// Read More toggle
function toggleReadMore() {
  const moreText = document.getElementById("more-text");
  moreText.classList.toggle("hidden");
}

// Fake Visitor Counter
let count = localStorage.getItem("visitorCount") || 0;
count++;
localStorage.setItem("visitorCount", count);
const visitorCountEl = document.getElementById("visitor-count");
if (visitorCountEl) visitorCountEl.textContent = count;

// Feedback Form
const feedbackForm = document.getElementById("feedback-form");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for your feedback!");
    this.reset();
  });
}