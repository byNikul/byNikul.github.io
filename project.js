// ================================
// 🚀 PROJECT PAGE LOADER
// ================================

// Get project ID from URL
const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

const container = document.getElementById("project-container");

if (!projectId) {
  container.innerHTML = "<div class='loading'>Project not found.</div>";
  throw new Error("No project id in URL");
}

// Find project
const project = projects.find(p => p.id === projectId);

if (!project) {
  container.innerHTML = "<div class='loading'>Invalid project ID.</div>";
  throw new Error("Project not found");
}

document.title = `${project.title} | Nikul Patel`;

// ================================
// 🧠 HELPERS
// ================================

function getTagHTML(tagKey) {
  const tag = TAGS[tagKey];
  if (!tag) return "";

  const domain = DOMAINS[tag.domain];

  function hexToRGBA(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  return `
  <span class="tag" style="
    border-color: ${domain.color};
    color: ${domain.color};
    background: ${hexToRGBA(domain.color, 0.125)};
  ">
    ${tag.label}
  </span>
`;
}

// Media helpers (getActiveMediaList, renderMediaItem, buildMediaGalleryUrl) loaded from media-shared.js
function getActiveMedia(view) {
  return getActiveMediaList(project, view);
}

function renderAttachments(attachments = []) {
  if (!attachments.length) return "";

  return `
    <h2 class="attachments-title">Attachments</h2>

    <div class="attachment-list">
      ${attachments
      .map(a => {
        const isComingSoon =
          !a.src || /\[coming soon\]/i.test(a.label || "");

        if (isComingSoon) {
          return `
        <span class="attachment-item attachment-pending">
          ⏳ ${a.label}
        </span>
      `;
        }

        const isExternal = /^https?:\/\//i.test(a.src);
        return `
        <a
          class="attachment-item"
          href="${a.src}"
          target="_blank"
          ${isExternal ? 'rel="noopener noreferrer"' : "download"}
        >
          📎 ${a.label}
        </a>
      `;
      })
      .join("")}
    </div>
  `;
}

// ================================
// 🎨 BUILD LAYOUT
// ================================

const projectViews = Array.isArray(project.views) && project.views.length
  ? project.views
  : null;

const requestedViewId = params.get("view");
let activeView = projectViews
  ? projectViews.find(v => v.id === requestedViewId) || projectViews[0]
  : null;

function getActiveDetailHTML(view) {
  return (view && view.detailHTML) ? view.detailHTML : project.detailHTML;
}

function getActiveAttachments(view) {
  if (!view || !view.aspectFilter) return project.attachments || [];
  const filtered = (project.attachments || []).filter(
    a => !a.aspect || a.aspect === view.aspectFilter
  );
  return filtered;
}

function renderViewSwitcher() {
  if (!projectViews) return "";

  return `
    <div class="project-views" id="project-views">
      <div class="project-views-label">Switch Focus View</div>
      <div class="project-views-tabs" role="tablist">
        ${projectViews
      .map(
        v => `
          <button
            type="button"
            class="view-tab ${v.id === activeView.id ? "active" : ""}"
            data-view="${v.id}"
            role="tab"
            aria-selected="${v.id === activeView.id ? "true" : "false"}"
          >
            ${v.label}
          </button>
        `
      )
      .join("")}
      </div>
    </div>
  `;
}

let activeMediaList = getActiveMedia(activeView);

function formatDetailHTML(html) {
  return String(html || "")
    .replace(/<table\b/gi, '<div class="table-scroll"><table')
    .replace(/<\/table>/gi, '</table></div>');
}

container.innerHTML = `
  <section class="project-text project-intro">
    <h1>${project.title}</h1>
    <h3 style="opacity:0.7;font-weight:400;">${project.subtitle}</h3>

    <p class="project-summary">${project.summary}</p>
    
    <div class="tag-row">
      ${project.years.map(y => `<span class="tag year">${y}</span>`).join("")}
      ${project.featured === true
    ? `<span class="tag featured-tag" style="background:#22d3ee20;color:#22d3ee;border-color:#22d3ee;">FEATURED</span>`
    : ""}
      ${(project.progress === "in-progress" || project.progress === "in progress")
    ? `<span class="tag progress-tag" style="background:#facc1520;color:#facc15;border-color:#facc15;">IN PROGRESS</span>`
    : ""}
    </div>

    <div class="tag-row">
      ${project.tags.map(getTagHTML).join("")}
    </div>

    ${renderViewSwitcher()}
  </section>

<section class="media-panel">
  <div class="media-frame" id="media-wrapper">

    <div class="media-header">
      <span>MEDIA VIEWPORT</span>
      <div class="media-header-actions">
        <a class="media-newtab" id="open-media-tab" href="#" target="_blank" rel="noopener noreferrer" title="Open full-tab media viewer">OPEN IN NEW TAB ↗</a>
        <button class="media-expand" id="expand-media" title="Expand">⤢</button>
      </div>
    </div>

    <div class="media-viewport" id="media-frame"></div>
  </div>

  <div class="media-controls" id="media-controls" style="${activeMediaList.length > 1 ? "" : "display:none;"}">
    <button id="prev-media">◀</button>
    <span id="media-count">01 / ${String(activeMediaList.length).padStart(2, "0")}</span>
    <button id="next-media">▶</button>
  </div>

  <div class="media-label" id="media-label"></div>
</section>

  <section class="project-text project-detail-wrap">
    <div class="project-detail" id="project-detail">
      ${formatDetailHTML(getActiveDetailHTML(activeView))}
      ${renderAttachments(getActiveAttachments(activeView))}
    </div>
  </section>
`;

// ================================
// 🖼 MEDIA LOGIC
// ================================

let currentMediaIndex = 0;
const mediaFrame = document.getElementById("media-frame");
const mediaLabel = document.getElementById("media-label");
const mediaControls = document.getElementById("media-controls");
const projectDetail = document.getElementById("project-detail");
const openMediaTab = document.getElementById("open-media-tab");

function updateMedia() {
  const item = activeMediaList[currentMediaIndex] || activeMediaList[0];
  if (!item) return;

  mediaFrame.innerHTML = renderMediaItem(item);

  if (openMediaTab) {
    openMediaTab.href = buildMediaGalleryUrl(
      project.id,
      activeView ? activeView.id : null,
      currentMediaIndex
    );
  }

  const count = document.getElementById("media-count");
  if (count) {
    count.textContent =
      `${String(currentMediaIndex + 1).padStart(2, "0")} / ${String(activeMediaList.length).padStart(2, "0")}`;
  }

  if (mediaControls) {
    mediaControls.style.display = activeMediaList.length > 1 ? "" : "none";
  }

  if (mediaLabel) {
    mediaLabel.textContent = item.label || "";
  }
}

function setActiveView(viewId) {
  if (!projectViews) return;
  const nextView = projectViews.find(v => v.id === viewId);
  if (!nextView) return;

  activeView = nextView;
  activeMediaList = getActiveMedia(activeView);
  currentMediaIndex = 0;

  document.querySelectorAll(".view-tab").forEach(btn => {
    const isActive = btn.dataset.view === activeView.id;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  if (projectDetail) {
    projectDetail.innerHTML =
      formatDetailHTML(getActiveDetailHTML(activeView)) +
      renderAttachments(getActiveAttachments(activeView));
  }

  updateMedia();

  const nextUrl = new URL(window.location.href);
  if (activeView.id === projectViews[0].id) {
    nextUrl.searchParams.delete("view");
  } else {
    nextUrl.searchParams.set("view", activeView.id);
  }
  window.history.replaceState({}, "", nextUrl);
}

const viewsContainer = document.getElementById("project-views");
if (viewsContainer) {
  viewsContainer.addEventListener("click", e => {
    const tab = e.target.closest(".view-tab");
    if (!tab) return;
    setActiveView(tab.dataset.view);
  });
}

if (projectDetail) {
  projectDetail.addEventListener("click", e => {
    const jump = e.target.closest("[data-switch-view]");
    if (!jump) return;
    setActiveView(jump.dataset.switchView);
    document.getElementById("project-views")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

// Initial load
updateMedia();

// Controls
const prevBtn = document.getElementById("prev-media");
const nextBtn = document.getElementById("next-media");

if (prevBtn) {
  prevBtn.onclick = () => {
    currentMediaIndex =
      (currentMediaIndex - 1 + activeMediaList.length) % activeMediaList.length;
    updateMedia();
  };
}

if (nextBtn) {
  nextBtn.onclick = () => {
    currentMediaIndex =
      (currentMediaIndex + 1) % activeMediaList.length;
    updateMedia();
  };
}

// ================================
// 🖥 MEDIA EXPAND LOGIC
// ================================

const expandBtn = document.getElementById("expand-media");
const mediaWrapper = document.getElementById("media-wrapper");

if (expandBtn && mediaWrapper) {
  expandBtn.addEventListener("click", () => {
    mediaWrapper.classList.toggle("expanded");
    document.body.classList.toggle("media-open");

    // Toggle icon
    if (mediaWrapper.classList.contains("expanded")) {
      expandBtn.textContent = "✕";
    } else {
      expandBtn.textContent = "⤢";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      mediaWrapper.classList.remove("expanded");
      document.body.classList.remove("media-open");
      expandBtn.textContent = "⤢";
    }
  });
}
