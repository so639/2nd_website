// Scroll-triggered animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');

      // Animate skill rings when skills section appears
      if (entry.target.classList.contains('skills')) {
        document.querySelectorAll('.ring').forEach(ring => {
          const span = ring.querySelector('span');
          const target = parseInt(span.dataset.value);
          let count = 0;

          const animateRing = () => {
            if (count <= target) {
              span.textContent = count + '%';
              ring.style.background = `conic-gradient(#ff6f91 ${count}%, #fff ${count}%)`;
              count++;
              requestAnimationFrame(animateRing);
            }
          };

          animateRing();
        });

        // Only run once
        observer.unobserve(entry.target);
      }
    }
  });
}, {
  threshold: 0.2,
});

// Observe all sections
document.querySelectorAll(
  '.main-wrapper, .intro, .skills, .projects, .contact, .header-photo'
).forEach(section => {
  observer.observe(section);
});

// Toggle menu
const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

menuToggle.addEventListener('click', () => {
  menu.classList.toggle('show');
});

//search button
const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

// Match visible names to real IDs
const items = [
  { name: "About Me", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Facebook", id: "Facebook" },
  { name: "Instagram", id: "Instagram" },
  { name: "YouTube", id: "YouTube" },
  { name: "WhatsApp", id: "Whatsapp" },
  { name: "LinkedIn", id: "LinkedIn" }
];

searchBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // prevent outside click from triggering immediately
  const isVisible = searchInput.style.display === "block";
  searchInput.style.display = isVisible ? "none" : "block";
  searchResults.style.display = "none";
  if (!isVisible) {
    searchInput.focus();
  }
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(query)
  );

  searchResults.innerHTML = "";

  if (query && filtered.length > 0) {
    searchResults.style.display = "block";
    filtered.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item.name;
      li.style.cursor = "pointer";
      li.addEventListener("click", () => {
        const target = document.getElementById(item.id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
        searchResults.style.display = "none";
        searchInput.value = "";
        searchInput.style.display = "none";
      });
      searchResults.appendChild(li);
    });
  } else {
    searchResults.style.display = "none";
  }
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-area")) {
    searchInput.style.display = "none";
    searchResults.style.display = "none";
  }
});
  