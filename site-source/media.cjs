const photos = [
  ["gallery-team-liberia-delegation", "Carrying the flag", "A flag bearer leads the Liberian delegation into a stadium."],
  ["gallery-athletics", "On the track", "A sprinter in Liberia colours runs towards the finish."],
  ["gallery-boxing", "Inside the ring", "Two boxers in red and blue headguards face each other."],
  ["gallery-football", "On the pitch", "Two footballers race for the ball."],
  ["gallery-team-celebration", "A team celebration", "Teammates in Liberia colours celebrate together."],
];
const albums = [
  ["album-national-athletics-trials", "National Athletics Trials", "A running track curves around a stadium.", ["gallery-athletics", "gallery-team-celebration"]],
  ["album-olympic-day-celebration", "Olympic Day Celebration", "Team members stand together in matching tracksuits.", ["gallery-team-liberia-delegation", "gallery-football"]],
];
function mediaPage({base, gallery, toolbar, archive, escape, photo}) {
  const assets = base + "assets/gallery/";
  const tiles = photos.map(([id, title, alt]) => `
    <a class="press-photo" href="${assets}${id}.webp" data-picture="${id}" data-title="${title}">
      <img src="${assets}${id}.webp" width="508" height="300" alt="${alt}" loading="lazy">
      <span>${title}</span>
    </a>`).join("");
  const covers = albums.map(([id, title, alt, members]) => `
    <a class="press-album" href="${assets}${id}.webp" data-picture="${id}" data-title="${title}" data-members="${[id,...members].join(" ")}">
      <img src="${assets}${id}.webp" width="230" height="103" alt="${alt}" loading="lazy">
      <span><strong>${title}</strong><small>${members.length+1} photos</small></span>
    </a>`).join("");
  const collections = gallery.map(g => `
    <a href="${archive}" class="album" data-item data-album data-category="${escape(g.category)}">
      ${photo(base,g.photo)}<span><small>${escape(g.category)}</small><strong>${escape(g.title)}</strong></span>
    </a>`).join("");
  return `
    <section class="press-hero"><div><h1>Media &amp; Gallery</h1><p>Photos, films and highlights from Team Liberia and the Olympic movement.</p></div></section>
    <div class="chips press-filters" role="group" aria-label="Media type" hidden>
      ${["All media","Photos","Videos","Albums"].map((name,i) => `<button type="button" data-view="${["all","photos","videos","albums"][i]}" aria-pressed="${i===0}">${name}</button>`).join("")}
    </div>
    <section class="press-section" data-media-section="photos"><h2>Latest Photos</h2><div class="press-mosaic">${tiles}</div></section>
    <div class="press-pair">
      <section class="press-section" data-media-section="videos"><h2>Video Highlights</h2>
        <div class="press-film"><video controls playsinline preload="none" poster="${assets}gallery-team-liberia-delegation.webp" aria-label="Team Liberia in pictures, a silent photo reel">
          <source src="${assets}team-liberia.mp4" type="video/mp4">
          <a href="${assets}team-liberia.mp4">Open photo reel</a>
        </video><div><small>Photo reel · 0:15</small><h3>Team Liberia in pictures</h3><p>From the flag procession to the finish line. A silent sequence of five showcase photographs.</p></div></div>
      </section>
      <section class="press-section" data-media-section="albums"><h2>Photo Albums</h2><div class="press-albums">${covers}</div></section>
    </div>
    <section class="press-section press-archive" data-media-section="albums"><h2>LNOC Archive</h2>
      ${toolbar("collections",["Olympics","Community","Development"])}
      <div class="tileGrid">${collections}</div>
      <a href="${archive}">Visit the official photo archive ↗</a>
    </section>
    <dialog class="press-viewer" aria-labelledby="album-title"><button type="button" data-close>Close ×</button>
      <div data-art></div><h2 id="album-title"></h2><p data-caption aria-live="polite"></p>
      <div class="actions"><button type="button" data-prev>← Previous</button><button type="button" data-next>Next →</button></div>
    </dialog>`;
}
module.exports = {mediaPage};
