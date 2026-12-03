const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const site = process.env.LNOC_PUBLIC_URL || "http://127.0.0.1:4179/website/";
const evidence = process.env.LNOC_SCREENSHOTS;
async function run() {
  const browser = await chromium.launch({ channel: "chrome" });
  const errors = [];
  try {
    if (evidence) fs.mkdirSync(evidence, { recursive: true });
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.on("pageerror", (e) => errors.push(e.message));
    const go = (route) => page.goto(new URL(route, site).href);
    const items = page.locator("[data-item]:visible");
    const screenshot = async (name, fullPage = false) => {
      if (evidence)
        await page.screenshot({
          path: path.join(evidence, name + ".png"),
          fullPage,
        });
    };
    for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
      for (const route of [
        "",
        "news/",
        "federations/",
        "events/",
        "media/",
        "contact/",
        "portal/",
        "about/",
        "leadership/",
      ]) {
        await go(route);
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          ),
          false,
          route + " overflow at " + width,
        );
        if ([390, 1440].includes(width))
          await screenshot(width + "-" + (route.replace("/", "") || "home"));
      }
      await go("");
      if ([390, 1440].includes(width)) await screenshot(width + "-full", true);
    }
    for (const [width, height] of [[1366, 620], [1920, 720]]) {
      await page.setViewportSize({ width, height });
      const shortcuts = await page.locator(".shortcut-bar").boundingBox();
      assert(shortcuts.y + shortcuts.height <= height, `Hero shortcuts below fold at ${width}×${height}`);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.click(".menu");
    assert(await page.locator("#menu").isVisible());
    await page.keyboard.press("Escape");
    assert(
      await page
        .locator(".menu")
        .evaluate((el) => el === document.activeElement),
    );
    for (const id of [
      "home",
      "sports",
      "news",
      "events",
      "about",
      "gallery",
      "contact",
      "leadership",
    ])
      assert.equal(await page.locator("#" + id).count(), 1);
    await page.clock.install({time:new Date("2026-12-03T12:00:00Z")});
    for (const [label,count] of [["Upcoming",4],["Past",2],["Federations",1],["All",4]]) {
      await page.locator("[data-meet-filters]").getByRole("button",{name:label,exact:true}).click();
      assert.equal(await page.locator(".meet-card:visible").count(),count);
    }
    await go("news/");
    assert.equal(await items.count(), 11);
    await page.selectOption("#filter", "Olympics");
    await page.fill("#query", "Dakar");
    assert.equal(await items.count(), 1);
    await page.reload();
    assert.equal(await items.count(), 1);
    await items.first().click();
    assert.match(await page.title(), /Dakar/);
    await page.goBack();
    assert.equal(await page.inputValue("#query"), "Dakar");
    await page.fill("#query", "zzzz");
    assert.equal(await items.count(), 0);
    await go("federations/");
    assert.equal(await items.count(), 11);
    await page.getByRole("button",{name:"Team sports",exact:true}).click();
    assert.equal(await items.count(), 4);
    await page.getByRole("button",{name:"All",exact:true}).click();
    await page.fill("#query", "Athletics");
    assert.equal(await items.count(), 1);
    await items.first().click();
    assert.match(await page.locator("h1").innerText(), /Athletics/);

    await go("events/");
    assert.equal(await items.count(), 15);
    await page.getByRole("button",{name:"Past",exact:true}).click();
    assert.equal(await items.count(), 8);
    await page.getByRole("button",{name:"Upcoming",exact:true}).click();
    assert.equal(await items.count(), 7);
    await go("media/");
    const views = page.getByRole("group", {name:"Media type"});
    await views.getByRole("button", {name:"Photos", exact:true}).click();
    assert.equal(await page.locator(".press-photo:visible").count(), 5);
    assert.equal(await page.locator(".press-film:visible").count(), 0);
    await page.locator(".press-photo").first().click();
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator("#album-title").innerText(), "On the track");
    await page.keyboard.press("Escape");
    await views.getByRole("button", {name:"Videos", exact:true}).click();
    const film = page.locator("video");
    await film.evaluate(video => video.play());
    assert.equal(await film.evaluate(video => Math.round(video.duration)), 15);
    await views.getByRole("button", {name:"Albums", exact:true}).click();
    assert(await film.evaluate(video => video.paused));
    await page.reload();
    assert.equal(await page.locator(".press-photo:visible").count(), 0);
    await page.locator(".press-album").first().click();
    await page.keyboard.press("ArrowLeft");
    assert.match(await page.locator("[data-caption]").innerText(), /3 of 3/);
    await page.keyboard.press("Escape");
    assert.equal(await items.count(), 8);
    await page.selectOption("#filter", "Development");
    assert.equal(await items.count(), 3);
    await items.first().click();
    await page.keyboard.press("ArrowRight");
    assert.match(await page.locator("#album-title").innerText(), /Handball/);
    await page.keyboard.press("Escape");
    assert(await items.first().evaluate((el) => el === document.activeElement));
    await go("contact/");
    assert.equal(
      await page.locator("form").evaluate((f) => f.checkValidity()),
      false,
    );
    await page.fill("[name=name]", "Fixture");
    await page.fill("[name=email]", "fixture@example.invalid");
    await page.selectOption("[name=subject]", "General enquiry");
    await page.fill("[name=message]", "Test & review");
    const session = await page.context().newCDPSession(page);
    await session.send("Page.enable");
    const requested = new Promise((resolve) =>
      session.once("Page.frameRequestedNavigation", (event) =>
        resolve(event.url),
      ),
    );
    await page.locator("form button").click();
    assert.match(
      await requested,
      /^mailto:info@liberianoc\.org\?.*Test%20%26%20review/,
    );
    assert.equal(await page.evaluate(() => localStorage.length), 0);
    await go("portal/");
    await page.locator('main a[href*="index.html#home"]').click();
    await page.waitForSelector(".entry");
    assert.deepEqual(errors, []);
    const offline = await browser.newPage({ javaScriptEnabled: false });
    await offline.goto(new URL("news/", site).href);
    assert.equal(await offline.locator("[data-item]").count(), 11);
    console.log(
      "Public site checks passed at seven widths, including filters, hashes, email draft, keyboard interactions, portal handoff and static news.",
    );
  } finally {
    await browser.close();
  }
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
