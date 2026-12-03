const menu = document.querySelector(".menu");
const navigation = document.querySelector("#menu");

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

  function filterList() {
    const term = query.value.trim().toLowerCase();
    let visible = 0;
    for (const item of items) {
      const text = item.textContent + " " + (item.dataset.search || "");
      const matchesGroup =
        !filter ||
        filter.value === "All" ||
        filter.value === item.dataset.category;
      item.hidden = !(matchesGroup && text.toLowerCase().includes(term));
      if (!item.hidden) visible++;
    }
    count.textContent = visible
      ? visible + (visible === 1 ? " result" : " results")
      : "No matches. Try a different search or filter.";
    if (location.protocol === "file:") return;
    if (query.value) url.searchParams.set("q", query.value);
    else url.searchParams.delete("q");
    if (filter && filter.value !== "All")
      url.searchParams.set("category", filter.value);
    else url.searchParams.delete("category");
    if (location.href !== url.href) history.replaceState(null, "", url);
  }
  query.addEventListener("input", filterList);
  filter?.addEventListener("change", filterList);
  filterList();
}

const dialog = document.querySelector("dialog");
if (dialog) {
  const albums = [...document.querySelectorAll("[data-album]")];
  let collection = [];
  let index = 0;
  function show(position) {
    index = (position + collection.length) % collection.length;
    const album = collection[index];
    document.querySelector("#album-title").textContent =
      album.querySelector("strong").textContent;
    dialog
      .querySelector("[data-art]")
      .replaceChildren(album.querySelector("img").cloneNode());
    dialog.querySelector("[data-caption]").textContent =
      "LNOC archive · " + (index + 1) + " of " + collection.length;
  }
  for (const album of albums) {
    album.setAttribute("aria-haspopup", "dialog");
    album.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      collection = albums.filter((item) => !item.hidden);
      show(collection.indexOf(album));
      dialog.showModal();
    });
  }
  dialog.querySelector("[data-close]").onclick = () => dialog.close();
  dialog.querySelector("[data-prev]").onclick = () => show(index - 1);
  dialog.querySelector("[data-next]").onclick = () => show(index + 1);
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") show(index + 1);
    if (event.key === "ArrowLeft") show(index - 1);
  });
}

const form = document.querySelector("[data-enquiry]");
if (form) {
  form.hidden = false;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const recipient = document.querySelector('a[href^="mailto:"]').href;
    const subject = encodeURIComponent(
      "Website enquiry from " + data.get("name"),
    );
    const body = encodeURIComponent(
      data.get("message") + "\n\nReply to: " + data.get("email"),
    );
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
