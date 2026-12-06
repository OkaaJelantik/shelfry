// PROTOTYPE — split-pane, chosen 2026-12-06. Throwaway; not the app.
const SKILLS = [
  {
    name: "context7-cli",
    source: "upstash/context7",
    path: "skills/context7-cli/SKILL.md",
    hash: "457b5073",
    installs: 2,
    updated: "6 Dec 2026",
    mode: "linked",
    security: { flagged: true, detail: "Snyk · medium · 2 findings" },
    description:
      "Use the ctx7 CLI to fetch library documentation and configure Context7 MCP. Activate when the user mentions \"ctx7\" or \"context7\", needs current docs for any library, or needs to set up Context7 for their AI coding agent.",
    lines: 128,
    body: `
      <h3>ctx7 CLI</h3>
      <p>The Context7 CLI does two things: fetches up-to-date library documentation and sets up Context7 MCP for your editor.</p>
      <p>Make sure the CLI is up to date before running commands:</p>
      <pre><code>npm install -g ctx7@latest</code></pre>
      <p>Or run directly without installing:</p>
      <pre><code>npx ctx7@latest &lt;command&gt;</code></pre>
      <h4>Fetch documentation</h4>
      <p>Resolve a library name to a Context7 id, then pull the docs for a topic. Always resolve first — guessing an id wastes a request and often returns the wrong library.</p>
      <pre><code>npx ctx7@latest library react
npx ctx7@latest docs /facebook/react "useEffect cleanup"</code></pre>
      <ul>
        <li><code>library</code> — find the id for a package, framework, or product.</li>
        <li><code>docs</code> — fetch documentation for an id and a topic.</li>
        <li><code>mcp</code> — print the MCP server config for an editor.</li>
      </ul>
      <h4>Configure MCP</h4>
      <p>Run setup for your editor; it writes the client config and prints what changed.</p>
      <pre><code>npx ctx7@latest setup --editor claude-code</code></pre>
      <hr />
      <h4>When not to use it</h4>
      <p>If the question is about a library you already have vendored locally, read the source instead — it is faster and it is the version you actually run.</p>
    `,
  },
  {
    name: "figcraft-cli",
    source: "StrongTheDev/figcraft-cli-skill",
    path: "SKILL.md",
    hash: "4e657753",
    installs: 2,
    updated: "6 Dec 2026",
    mode: "linked",
    security: { flagged: false, detail: "gen + socket clean" },
    description:
      "Create, edit, inspect and render FigCraft design files (.figcraft) from the command line with figcraft-cli — no GUI needed. Use this whenever the user wants to design or mock up screens, pages or components.",
    lines: 96,
    body: `
      <h3>figcraft-cli</h3>
      <p><code>figcraft-cli</code> is FigCraft without a window. You drive it by feeding it commands and it saves a <code>.figcraft</code> document you can render to PNG and look at.</p>
      <h4>1. Find the CLI (don't assume a path)</h4>
      <p>It usually lives in FigCraft's install folder and is often not on PATH. Locate it in this order: the user's stated path → <code>FIGCRAFT_CLI</code> env var → <code>where figcraft-cli</code> → common install dirs.</p>
      <pre><code>node scripts/figcraft-builder.js --where</code></pre>
      <h4>2. The mental model</h4>
      <ul>
        <li>A <b>script</b> is JSONL — one command per line.</li>
        <li><b>Discover commands instead of guessing</b>: <code>figcraft-cli commands --json --filter &lt;word&gt;</code>.</li>
        <li>Steps can't reference earlier results, so write a small generator.</li>
      </ul>
      <h4>3. Render and look</h4>
      <p>Rendering is the verification step. If you did not look at the PNG, you did not finish.</p>
      <pre><code>figcraft-cli render result.figcraft --out result.png</code></pre>
    `,
  },
];

const WORKSPACES = [
  { path: "/home/lann/Projects/shelfry", remote: "OkaaJelantik/shelfry", mode: "linked" },
  { path: "/home/lann/Projects/sitepilot", remote: "OkaaJelantik/sitepilot", mode: "copied" },
];

const el = (html) => {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

function renderRail(selected) {
  return SKILLS.map(
    (s) => `
    <button class="bp-master" data-skill="${s.name}" aria-current="${s.name === selected}">
      <span class="glyph on"></span>
      <span class="skill-name">${s.name}</span>
      ${s.security.flagged ? '<span class="chip flagged" title="Security finding">!</span>' : ""}
    </button>`
  ).join("");
}

function renderDetail(s) {
  return `
    <div class="bp-detail" data-detail>
      <div class="bp-detail-head">
        <h2 class="bp-name">${s.name}</h2>
        <span class="chip">${s.mode}</span>
        ${s.security.flagged ? '<span class="chip flagged">snyk medium</span>' : ""}
      </div>
      <p class="bp-desc">${s.description}</p>

      <dl class="bp-meta">
        <dt>Source</dt><dd class="mono">${s.source}</dd>
        <dt>Path</dt><dd class="mono">${s.path}</dd>
        <dt>Hash</dt><dd class="mono">${s.hash}…</dd>
        <dt>Updated</dt><dd>${s.updated}</dd>
        <dt>Security</dt><dd>${s.security.detail}</dd>
      </dl>

      <div class="bp-preview-block">
        <div class="bp-frame">
          <div class="bp-frame-bar">
            <span>Skill.md</span>
            <span class="path">${s.path}</span>
            <span class="count">${s.lines} lines</span>
          </div>
          <div class="bp-skillmd" tabindex="0" aria-label="SKILL.md contents, scrollable">${s.body}</div>
        </div>
      </div>

      <div class="bp-installs">
        <div class="section-head">
          <span class="section-title">Installed in</span>
          <span class="section-note">${WORKSPACES.length} workspaces</span>
        </div>
        <div class="list">
          ${WORKSPACES.map(
            (w) => `
            <div class="row">
              <span class="glyph hollow"></span>
              <span class="skill-name">${w.remote}</span>
              <span class="chip">${w.mode}</span>
              <span class="source">${w.path}</span>
            </div>`
          ).join("")}
        </div>
      </div>
    </div>`;
}

const slot = document.querySelector("[data-list]");
const host = document.createElement("div");
host.className = "split";
slot.replaceWith(host);
const railHost = document.createElement("div");
railHost.className = "bp-rail";
const detailHost = document.createElement("div");
host.append(railHost, detailHost);

let selected = SKILLS[0].name;

function paint() {
  const s = SKILLS.find((k) => k.name === selected) || SKILLS[0];
  railHost.innerHTML = renderRail(s.name);
  detailHost.innerHTML = renderDetail(s);
  document.querySelectorAll(".bp-master").forEach((b) => {
    b.addEventListener("click", () => {
      selected = b.dataset.skill;
      paint();
    });
  });
}
paint();
