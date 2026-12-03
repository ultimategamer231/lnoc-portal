const menu = document.querySelector(".menu");
const navigation = document.querySelector("#menu");

if (location.pathname === "/") {
  document.querySelector(".skip").href = location.pathname + location.search + "#main";
  // Older meet desk bookmarks used the domain root with a workspace fragment.
  if (["#home", "#overview", "#athlete", "#federation", "#review", "#selection"].includes(location.hash)) {
    location.replace("/index.html" + location.search + location.hash);
  }
}

menu.hidden = false;

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
}
menu.addEventListener("click", () =>
  setMenu(menu.getAttribute("aria-expanded") === "false"),
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest("header")) setMenu(false);
});

const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Monrovia",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());
for (const event of document.querySelectorAll("[data-start]")) {
  const past = event.dataset.end < today;
  const upcoming = event.dataset.start > today;
  event.dataset.category = past ? "Past date" : "Current / scheduled";
  let status = "Listed date range";
  if (past) status = "Past date";
  else if (upcoming) status = "Scheduled";
  else if (event.dataset.precision === "window")
    status = "Listed programme window";
  event.querySelector("[data-status]").textContent = status;
}

const tools = document.querySelector("[data-tools]");
if (tools) {
  tools.hidden = false;
  const query = tools.querySelector("#query");
  const filter = tools.querySelector("#filter");
  const count = tools.querySelector("output");
  const items = [...document.querySelectorAll("[data-item]")];
  const url = new URL(location.href);
  query.value = url.searchParams.get("q") || "";
  const category = url.searchParams.get("category");
  if (filter && [...filter.options].some((option) => option.value === category))
    filter.value = category;

  const chips = [...tools.querySelectorAll("[data-chip]")];
  let group = chips.some(chip => chip.dataset.chip === category) ? category : "All";
  for (const chip of chips) chip.addEventListener("click", () => {
    group = chip.dataset.chip;
    filterList();
  });

  function filterList() {
    const selected = filter?.value || group;
    for (const chip of chips) chip.setAttribute("aria-pressed", String(chip.dataset.chip === selected));
    const term = query.value.trim().toLowerCase();
    let visible = 0;
    for (const item of items) {
      const text = item.textContent + " " + (item.dataset.search || "");
      const matchesGroup =
        selected === "All" || selected === item.dataset.category ||
        (item.dataset.tags || "").split("|").includes(selected);
      item.hidden = !(matchesGroup && text.toLowerCase().includes(term));
      if (!item.hidden) visible++;
    }
    count.textContent = visible
      ? visible + (visible === 1 ? " result" : " results")
      : "No matches. Try a different search or filter.";
    if (location.protocol === "file:") return;
    const url = new URL(location.href);
    if (query.value) url.searchParams.set("q", query.value);
    else url.searchParams.delete("q");
    if (selected !== "All")
      url.searchParams.set("category", selected);
    else url.searchParams.delete("category");
    if (location.href !== url.href) history.replaceState(null, "", url);
  }
  query.addEventListener("input", filterList);
  filter?.addEventListener("change", filterList);
  filterList();
}

const viewer = document.querySelector(".press-viewer");
if (viewer) {
  const archiveLinks = [...document.querySelectorAll("[data-album]")];
  const pictures = [...document.querySelectorAll("[data-picture]")];
  const mosaic = pictures.filter(link => !link.dataset.members);
  const byId = new Map(pictures.map(link => [link.dataset.picture, link]));
  let slides = [];
  let position = 0;
  let collectionTitle = "";

  function showSlide(index) {
    position = (index + slides.length) % slides.length;
    const link = slides[position];
    const image = link.querySelector("img").cloneNode();
    image.loading = "eager";
    viewer.querySelector("[data-art]").replaceChildren(image);
    viewer.querySelector("#album-title").textContent = link.dataset.title || link.querySelector("strong").textContent;
    viewer.querySelector("[data-caption]").textContent = collectionTitle + " · " + (position + 1) + " of " + slides.length;
  }
  for (const link of [...archiveLinks, ...pictures]) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.hasAttribute("data-album")) {
        slides = archiveLinks.filter(item => !item.hidden);
        collectionTitle = "LNOC archive";
      } else if (link.dataset.members) {
        slides = link.dataset.members.split(" ").map(id => byId.get(id));
        collectionTitle = link.dataset.title;
      } else {
        slides = mosaic;
        collectionTitle = "Latest photos";
      }
      showSlide(slides.indexOf(link));
      viewer.showModal();
    });
  }
  viewer.querySelector("[data-close]").onclick = () => viewer.close();
  viewer.querySelector("[data-prev]").onclick = () => showSlide(position - 1);
  viewer.querySelector("[data-next]").onclick = () => showSlide(position + 1);
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") showSlide(position + 1);
    if (event.key === "ArrowLeft") showSlide(position - 1);
  });

  const filters = document.querySelector(".press-filters");
  const buttons = [...filters.querySelectorAll("[data-view]")];
  const sections = document.querySelectorAll("[data-media-section]");
  const video = document.querySelector(".press-film video");
  const mediaURL = new URL(location.href);
  function setView(view) {
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.view === view));
    for (const section of sections) section.hidden = view !== "all" && section.dataset.mediaSection !== view;
    if (video.closest("section").hidden) video.pause();
  }
  const initialView = mediaURL.searchParams.get("view");
  setView(buttons.some(button => button.dataset.view === initialView) ? initialView : "all");
  filters.hidden = false;
  for (const button of buttons) button.addEventListener("click", () => {
    const view = button.dataset.view;
    setView(view);
    if (location.protocol === "file:") return;
    const url = new URL(location.href);
    if (view === "all") url.searchParams.delete("view");
    else url.searchParams.set("view", view);
    history.replaceState(null, "", url);
  });
}


const mapToggle = document.querySelector("[data-map-src]");
if (mapToggle) {
  mapToggle.hidden = false;
  mapToggle.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.title = "Google Maps street map of Randall Street, Monrovia";
    frame.referrerPolicy = "no-referrer-when-downgrade";
    frame.allowFullscreen = true;
    frame.src = mapToggle.dataset.mapSrc;
    mapToggle.parentElement.replaceChildren(frame);
    frame.focus();
  }, {once:true});
}

const form = document.querySelector("[data-enquiry]");
if (form) {
  form.hidden = false;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const recipient = document.querySelector('a[href^="mailto:"]').href;
    const subject = encodeURIComponent(
      data.get("subject") + " enquiry from " + data.get("name"),
    );
    const body = encodeURIComponent(
      data.get("message") + "\n\nReply to: " + data.get("email"),
    );
    form.querySelector("[data-draft-status]").textContent = "Continue in your email app to send. You can also email " + recipient.slice(7) + " directly.";
    location.href = recipient + "?subject=" + subject + "&body=" + body;
  });
}

const share = document.querySelector("[data-copy]");
if (share && navigator.clipboard) {
  share.hidden = false;
  share.onclick = async () => {
    const feedback = document.querySelector("[data-share-status]");
    try {
      await navigator.clipboard.writeText(location.href);
      feedback.textContent = "Story link copied.";
    } catch {
      feedback.textContent = "Copy this page’s address from your browser.";
    }
  };
}

const meetFilters = document.querySelector("[data-meet-filters]");
if (meetFilters) {
  meetFilters.hidden = false;
  const cards = [...document.querySelectorAll("[data-meet-end]")];
  meetFilters.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const filter = button.textContent;
    for (const option of meetFilters.querySelectorAll("button")) {
      option.setAttribute("aria-pressed", String(option === button));
    }
    let count = 0;
    for (const card of cards) {
      const past = card.dataset.meetEnd < today;
      const show = filter === "All" ? card.dataset.archive === "false"
        : filter === "Upcoming" ? !past
        : filter === "Past" ? past
        : card.dataset.federation === "true";
      card.hidden = !show;
      if (show) count++;
    }
    const note = document.querySelector("[data-meet-note]");
    note.textContent = count === 0 ? "No featured meets in this period."
      : filter === "Past" ? "Past dates · Event archive"
      : "August 2027 · Sample programme";
  });
}

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("reveal-enter");
      observer.unobserve(entry.target);
    }
  });
  for (const block of document.querySelectorAll("main > section, .pitch-story, .sport-split, .meet-card, .committee-band, .sport-file, .event-file, .visit-map, .pathway-links, .message-panel, .office-panel")) {
    if (block.getBoundingClientRect().top >= innerHeight) observer.observe(block);
  }
}
window.addEventListener("load", () => document.querySelector(".page-progress")?.remove(), { once: true });
