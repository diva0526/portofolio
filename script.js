/* ================= FETCH DATA ================= */
fetch("data.json")
.then(res => res.json())
.then(data => {

  const projectList = document.getElementById("project-list");
  const certList = document.getElementById("certificate-list");

  /* ================= PROJECT ================= */
  data.projects.forEach(p => {
    projectList.innerHTML += `
      
      <a href="${p.link || '#'}" target="_blank" 
         class="card fade block group">

        <div class="overflow-hidden rounded-xl">
          <img src="${p.image}" 
               class="w-full h-48 object-cover transition duration-300 group-hover:scale-110">
        </div>

        <div class="p-4">
          <h3 class="font-bold mb-1">${p.title}</h3>
          <p class="text-sm text-gray-400 mb-3">${p.description}</p>

          ${p.link ? `<span class="project-btn">View Project →</span>` : ``}
        </div>

      </a>

    `;
  });

  /* ================= CERTIFICATE ================= */
  data.certificates.forEach(c => {
    certList.innerHTML += `
      <div class="card fade">
        <img src="${c.image}">
        <div class="p-4">
          <h3 class="font-bold mb-1">${c.title}</h3>
          <p class="text-sm text-gray-400 mb-2">${c.description || ""}</p>

          <button onclick="openPDF('${c.file}')" class="preview-btn">
            Preview →
          </button>
        </div>
      </div>
    `;
  });

  observe();
});


/* ================= MODAL PDF ================= */
const modal = document.getElementById("pdfModal");
const pdfViewer = document.getElementById("pdfViewer");
const downloadBtn = document.getElementById("downloadPDF");

/* OPEN PDF */
function openPDF(file){
  const isMobile = window.innerWidth <= 768;

  if(isMobile){
    // 📱 HP → buka langsung (biar ga kosong)
    window.open(file, "_blank");
  } else {
    // 💻 Desktop → tetap pakai modal
    modal.classList.add("show");

    pdfViewer.src = file + "#view=FitH";
    downloadBtn.href = file;
  }
}

/* CLOSE MODAL */
function closeModal(){
  modal.classList.remove("show");

  setTimeout(() => {
    pdfViewer.src = "";
  }, 200);
}

document.getElementById("closeModal").onclick = closeModal;

modal.addEventListener("click", e => {
  if(e.target === modal){
    closeModal();
  }
});


/* ================= SCROLL ANIMATION ================= */
function observe() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add("show");
      }
    });
  });

  document.querySelectorAll(".fade").forEach(el => {
    observer.observe(el);
  });
}


/* ================= SKILL FILTER ================= */
const buttons = document.querySelectorAll(".skill-btn");
const cards = document.querySelectorAll(".skill-card-item");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    cards.forEach(card => {
      card.classList.add("fade-out");

      setTimeout(() => {
        const category = card.dataset.category;

        if (filter === "all" || filter === category) {
          card.classList.remove("hide");

          setTimeout(() => {
            card.classList.remove("fade-out");
            card.classList.add("fade-in");
          }, 50);

        } else {
          card.classList.add("hide");
        }
      }, 200);
    });

  });
});


/* ================= NAV ACTIVE ================= */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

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
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


/* ================= SEND MAIL ================= */
function sendMail(e){
  e.preventDefault();

  const name = e.target[0].value;
  const email = e.target[1].value;
  const message = e.target[2].value;

  window.location.href =
    `mailto:divaayufatmawati712@gmail.com?subject=Message from ${name}&body=${message} (from: ${email})`;
}
