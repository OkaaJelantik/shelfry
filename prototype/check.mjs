// PROTOTYPE self-check.
//   PLAYWRIGHT_CORE=/tmp/proto-verify/node_modules/playwright-core/index.mjs node prototype/check.mjs
const { firefox } = await import(process.env.PLAYWRIGHT_CORE || "playwright-core");
const exe = process.env.FIREFOX_EXE || "/home/lann/.cache/ms-playwright/firefox-1572/firefox/firefox";
const here = new URL(".", import.meta.url);

const b = await firefox.launch({ executablePath: exe });
let fail = 0;
const assert = (ok, msg) => { if (!ok) { fail++; console.error("FAIL", msg); } else console.log("ok  ", msg); };

for (const page of ["index.html", "single.html"]) {
  const ctx = await b.newContext({ viewport: { width: 1400, height: 900 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(new URL(page, here).href, { waitUntil: "load" });
  await p.waitForTimeout(200);

  const base = await p.evaluate(() => {
    const f = document.querySelector(".bp-skillmd");
    return {
      railRows: document.querySelectorAll(".bp-master").length,
      detailName: document.querySelector(".bp-name")?.textContent,
      scrollable: f.scrollHeight > f.clientHeight + 8,
      clientH: f.clientHeight,
      hasBar: !!document.querySelector(".bp-frame-bar .path"),
      checkButtons: [...document.querySelectorAll("button")].filter((x) => /check update/i.test(x.textContent)).length,
      rowLevelUpdate: document.querySelectorAll(".row-actions, .ct-actions").length,
      overflowX: document.documentElement.scrollWidth > innerWidth,
    };
  });

  const ia = await p.evaluate(() => ({
    labels: [...document.querySelectorAll(".sidebar-label")].map((e) => e.textContent.trim().split(/\s+/)[0]),
    title: document.querySelector(".page-title").textContent,
    hasCollections: /collections/i.test(document.querySelector(".sidebar").textContent),
  }));
  assert(ia.labels.join(",") === "Skills,Templates,App", `${page}: sidebar groups are Skills/Templates/App (got ${ia.labels})`);
  assert(!ia.hasCollections, `${page}: no "Collections" group`);
  assert(ia.title === "Skills library", `${page}: page title names the resource (got ${ia.title})`);
  assert(base.railRows === 2, `${page}: rail shows 2 skills`);
  const nest = await p.evaluate(() => {
    const labelX = document.querySelector(".nav-group > .sidebar-label").getBoundingClientRect().x;
    const items = [...document.querySelectorAll(".nav-group > .nav-item")];
    const allIndented = items.every((e) => e.getBoundingClientRect().x > labelX + 8);
    const rail = getComputedStyle(document.querySelector(".nav-group > .nav-item"), "::before");
    const lone = [...document.querySelectorAll(".nav-group")].find((g) => g.querySelectorAll(".nav-item").length === 1);
    const loneRail = lone ? getComputedStyle(lone.querySelector(".nav-item"), "::before").display : "none";
    return { allIndented, railW: rail.width, railBg: rail.backgroundColor, loneRail, itemCount: items.length };
  });
  assert(nest.allIndented, `${page}: nav children indent past the group label (parent/child reads)`);
  assert(nest.railW === "1px", `${page}: children hang off a 1px guide rail`);
  assert(nest.loneRail === "none", `${page}: lone child gets no rail stub`);
  assert(base.detailName === "context7-cli", `${page}: first skill selected`);
  assert(base.hasBar, `${page}: preview frame has a path bar`);
  assert(base.scrollable, `${page}: SKILL.md preview is its own scroll region (clientH ${base.clientH})`);
  assert(base.checkButtons === 1, `${page}: exactly one Check updates`);
  assert(base.rowLevelUpdate === 0, `${page}: no per-row update controls`);
  assert(base.overflowX === false, `${page}: no horizontal overflow`);

  // scrolling the frame must not scroll the page
  const scrolled = await p.evaluate(() => {
    const f = document.querySelector(".bp-skillmd");
    const before = scrollY;
    f.scrollTop = 400;
    return { frameTop: f.scrollTop, pageMoved: scrollY !== before };
  });
  assert(scrolled.frameTop > 100, `${page}: frame scrolls internally (top ${Math.round(scrolled.frameTop)})`);

  // switching skill resets to the top of the new document
  await p.click('.bp-master[data-skill="figcraft-cli"]');
  await p.waitForTimeout(120);
  const swapped = await p.evaluate(() => ({
    name: document.querySelector(".bp-name")?.textContent,
    frameTop: document.querySelector(".bp-skillmd").scrollTop,
  }));
  assert(swapped.name === "figcraft-cli", `${page}: rail click swaps detail`);
  assert(swapped.frameTop === 0, `${page}: new document starts at top`);

  assert(errs.length === 0, `${page}: no page errors ${errs.join(";")}`);
  await ctx.close();
}
await b.close();
process.exit(fail ? 1 : 0);
