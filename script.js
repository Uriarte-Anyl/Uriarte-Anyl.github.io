const portfolioData = [
  {
    title: "Hello, ahb / AHB",
    description: "Bot that gives advice on habits & behaviors.",
    hasLink: false,
    inDevelopment: true,
    link: "",
  },

  {
    title: "Community",
    description: "Q&A threads for students & school orgs.",
    hasLink: false,
    inDevelopment: true,
    link: "",
  },

  {
    title: "Event management platform",
    description: "Finals project; organize, manage, attend & email.",
    hasLink: true,
    inDevelopment: false,
    link: "https://github.com/pupstc-student-academic-works/adet-grp-7",
  },

  {
    title: "Image classification",
    description: "Summer project; PyTorch, AdamW, & Matplotlib.",
    hasLink: true,
    inDevelopment: false,
    link: "https://github.com/Uriarte-Anyl/image-classification",
  },
  {
    title: "Point of sale platform",
    description: "Lab project; simple CRUD system about a coffee shop.",
    hasLink: true,
    inDevelopment: false,
    link: "Course/ADET/A04/index.html",
  },
  {
    title: "Class scheduling system",
    description: "Web-based scheduling system for a private school.",
    hasLink: true,
    inDevelopment: false,
    link: "https://github.com/StackedFrogs/Easechedemy.com",
  },
];

const linkIconSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="currentColor" class="bi bi-arrow-up-right fg-3" viewBox="0 0 16 16">
    <path fill-rule="evenodd" d="M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0z"/>
  </svg>`;

const inDevelopmentLabel = `<span class="in-development ibm-plex-sans-condensed fs-xxs fg-4 fw-700">in development</span>`;

function renderContent(content) {
  const projectContainerElement = document.getElementById("projectContainer");

  content.forEach((data) => {
    // In-development projects show a label instead of the arrow, and are never linked
    const isLinked = data.hasLink && !data.inDevelopment;
    const trailingElement = data.inDevelopment
      ? inDevelopmentLabel
      : isLinked
        ? linkIconSvg
        : "";

    const titleColor = data.inDevelopment ? "fg-4" : "fg-black";

    const descriptionColor = data.inDevelopment ? "fg-4" : "fg-black";

    const articleHtml = `
      <article>
        <div class="d-flex flex-row justify-content-between">
          <header class="ibm-plex-sans-condensed fs-xs ${titleColor} fw-700">${data.title}</header>
          ${trailingElement}
        </div>
        <p class="mb-1 ibm-plex-serif fs-xs ${descriptionColor}">${data.description}</p>
        <div class="project-line border-bottom border" style="border-style: dotted!important; border-color: oklch(0.65 0 0)"></div>
      </article>
    `;

    const projectInfoWrapperElement = document.createElement("div");
    projectInfoWrapperElement.className = "col-12";

    projectInfoWrapperElement.innerHTML = isLinked
      ? `<a href="${data.link}" target="_blank" rel="noopener noreferrer" class="project-link d-block text-decoration-none">${articleHtml}</a>`
      : articleHtml;

    projectContainerElement.appendChild(projectInfoWrapperElement);
  });
}

renderContent(portfolioData);
