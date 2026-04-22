fetch("data.json")
.then(res => res.json())
.then(data => {

  const projectList = document.getElementById("project-list");
  const certList = document.getElementById("certificate-list");

  /* PROJECT */
  data.projects.forEach(p => {
    projectList.innerHTML += `
      <div class="card fade cursor-pointer"
           onclick="${p.link ? `window.open('${p.link}', '_blank')` : ''}">
        <img src="${p.image}">
        <div class="p-4">
          <h3 class="font-bold mb-1">${p.title}</h3>
          <p class="text-sm text-gray-400 mb-3">${p.description}</p>

          ${p.link ? `<span class="project-btn">View Project →</span>` : ``}
        </div>
      </div>
    `;
  });

  /* CERTIFICATE */
  data.certificates.forEach(c => {
    certList.innerHTML += `
      <div class="card fade">
        <img src="${c.image}">
        <div class="p-4">
          <h3 class="font-bold mb-1">${c.title}</h3>
          <p class="text-sm text-gray-400 mb-2">${c.description}</p>

          <button onclick="openPDF('${encodeURI(c.file)}')" class="preview-btn">
            Preview →
          </button>
        </div>
      </div>
    `;
  });

  observe();
  activateCursorHover();
});

/* modal */
const modal = document.getElementById("pdfModal");
const pdfViewer = document.getElementById("pdfViewer");

function openPDF(file){
  modal.classList.remove("hidden");
  pdfViewer.src = file;
}

function closeModal(){
  modal.classList.add("hidden");
  pdfViewer.src = "";
}

document.getElementById("closeModal").onclick = closeModal;

modal.addEventListener("click", e => {
  if(e.target === modal){
    closeModal();
  }
});

/* scroll */
function observe() {
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add("show");
      }
    });
  });

  document.querySelectorAll(".fade").forEach(el=>{
    observer.observe(el);
  });
}
