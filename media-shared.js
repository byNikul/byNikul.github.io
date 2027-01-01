// ================================
// 🔗 SHARED MEDIA HELPERS
// ================================

function getActiveMediaList(project, view) {
  if (!project || !Array.isArray(project.media)) return [];
  if (!view || !view.aspectFilter) return project.media;

  const filtered = project.media.filter(
    item =>
      item.aspect === view.aspectFilter ||
      (Array.isArray(item.aspects) && item.aspects.includes(view.aspectFilter))
  );
  return filtered.length ? filtered : project.media;
}

function renderMediaItem(item) {
  if (!item) return "";

  if (item.type === "image") {
    return `
      <div class="media-bg" style="background-image:url('${item.src}')"></div>
      <img src="${item.src}" alt="${item.label || "Project media"}">
    `;
  }

  if (item.type === "video") {
    return `
      <div class="media-bg"></div>
      <video src="${item.src}" controls preload="metadata"></video>
    `;
  }

  if (item.type === "pdf") {
    return `<iframe src="assets/vendor/pdf-viewer.html?file=${encodeURIComponent(item.src)}" class="media-website" allowfullscreen></iframe>`;
  }

  if (item.type === "sketchfab") {
    return `<iframe src="${item.src}" allowfullscreen></iframe>`;
  }

  if (item.type === "model") {
    const upParam = item.up ? `&up=${encodeURIComponent(item.up)}` : "";
    return `<iframe src="assets/vendor/glb-viewer.html?model=${encodeURIComponent(item.src)}${upParam}" class="media-website" allowfullscreen></iframe>`;
  }

  if (item.type === "website") {
    return `
    <div class="media-bg"></div>
    <iframe
      src="${item.src}"
      class="media-website"
      loading="lazy"
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      referrerpolicy="no-referrer"
    ></iframe>
  `;
  }

  return `<img src="${typeof PLACEHOLDER_IMAGE !== "undefined" ? PLACEHOLDER_IMAGE : ""}" alt="Placeholder">`;
}

function buildMediaGalleryUrl(projectId, viewId, slideIndex = 0) {
  const url = new URL("media.html", window.location.href);
  url.searchParams.set("id", projectId);
  if (viewId) {
    url.searchParams.set("view", viewId);
  }
  if (slideIndex > 0) {
    url.searchParams.set("slide", String(slideIndex + 1));
  }
  return `${url.pathname.split("/").pop()}${url.search}`;
}
