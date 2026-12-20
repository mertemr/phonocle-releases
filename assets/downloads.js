// Fills the download table from the newest GitHub release, pre-releases included.
(() => {
  const REPO = "mertemr/phonocle-releases";
  const API = `https://api.github.com/repos/${REPO}/releases?per_page=10`;
  const ALL = `https://github.com/${REPO}/releases`;

  // Matched against asset names; the first match per system wins.
  const SYSTEMS = [
    { id: "windows", short: "Windows", label: "Windows 10 and 11", note: "Installer", match: /-setup\.exe$/i },
    { id: "windows-zip", label: "Windows, portable", note: "Zip, no installer", match: /windows.*\.zip$/i },
    { id: "deb", short: "Debian and Ubuntu", label: "Debian and Ubuntu", note: ".deb package", match: /_amd64\.deb$/i },
    { id: "arch", label: "Arch Linux", note: "pacman package", match: /\.pkg\.tar\.zst$/i },
    { id: "tar", short: "Linux", label: "Other Linux", note: "Tarball with install script", match: /x86_64\.tar\.gz$/i },
  ];

  const table = document.getElementById("downloads");
  const meta = document.getElementById("release-meta");
  const primary = document.getElementById("primary-download");
  const hint = document.getElementById("primary-hint");

  const size = (bytes) => `${(bytes / 1048576).toFixed(1)} MB`;

  const el = (tag, attrs = {}, text) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function guessSystem() {
    const ua = navigator.userAgent;
    if (/Windows/i.test(ua)) return "windows";
    if (/Android|iPhone|iPad/i.test(ua)) return null;
    if (/Ubuntu|Debian/i.test(ua)) return "deb";
    if (/Linux/i.test(ua)) return "tar";
    return null;
  }

  function render(release) {
    const rows = SYSTEMS.map((s) => ({ ...s, asset: release.assets.find((a) => s.match.test(a.name)) }))
      .filter((s) => s.asset);
    if (rows.length === 0) {
      table.replaceChildren(el("p", { class: "error" }, "This release has no PC downloads yet."));
      return;
    }

    const tbody = el("tbody");
    for (const row of rows) {
      const tr = el("tr");
      const td = el("td");
      td.append(el("a", { href: row.asset.browser_download_url }, row.label));
      td.append(el("span", { class: "file" }, `${row.note}: ${row.asset.name}`));
      tr.append(td, el("td", {}, size(row.asset.size)));
      tbody.append(tr);
    }
    const t = el("table", { class: "downloads" });
    const head = el("thead");
    const hr = el("tr");
    hr.append(el("th", { scope: "col" }, "System"), el("th", { scope: "col" }, "Size"));
    head.append(hr);
    t.append(head, tbody);
    table.replaceChildren(t);

    const date = new Date(release.published_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
    meta.replaceChildren(
      `Version ${release.tag_name.replace(/^v/, "")}, ${date}. `,
      el("a", { href: release.html_url }, "Release notes and checksums"),
      ".",
    );

    const mine = rows.find((r) => r.id === guessSystem());
    if (mine) {
      primary.href = mine.asset.browser_download_url;
      primary.querySelector("span").textContent = `Download for ${mine.short}`;
      hint.textContent = `${mine.note}, ${size(mine.asset.size)}. Other systems are listed below.`;
    }
  }

  function showError() {
    const box = el("div", { class: "error", role: "alert" });
    const p = el("p", {}, "The download list could not be loaded. ");
    p.append(el("a", { href: ALL }, "Open the releases on GitHub"), " or try again.");
    const retry = el("button", { type: "button", class: "button" }, "Try again");
    retry.addEventListener("click", load);
    box.append(p, retry);
    table.replaceChildren(box);
  }

  async function load() {
    const retry = table.querySelector("button");
    if (retry) retry.disabled = true;
    try {
      const res = await fetch(API, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) throw new Error(String(res.status));
      const release = (await res.json()).find((r) => !r.draft);
      if (!release) {
        const p = el("p", { class: "error" }, "No release has been published yet. ");
        p.append(el("a", { href: ALL }, "Check the releases page"), " later.");
        table.replaceChildren(p);
        return;
      }
      render(release);
    } catch {
      showError();
    }
  }

  load();
})();
