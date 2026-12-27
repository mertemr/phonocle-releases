// Fills the download list from the newest GitHub release, pre-releases included.
(() => {
  const REPO = "mertemr/phonocle-releases";
  const API = `https://api.github.com/repos/${REPO}/releases?per_page=10`;
  const ALL = `https://github.com/${REPO}/releases`;

  // Matched against asset names; the first match per package wins.
  const WINDOWS = [
    { id: "windows", short: "Windows", label: "Windows 10 and 11", note: "Installer", match: /-setup\.exe$/i },
    { id: "windows-zip", label: "Windows, portable", note: "Zip, no installer", match: /windows.*\.zip$/i },
  ];
  const LINUX = [
    { id: "appimage", short: "Linux", label: "AppImage", names: "AppImage", note: "Most distributions, runs without installing",
      match: /x86_64\.AppImage$/i, command: (file) => `chmod +x ${file} && ./${file}` },
    { id: "deb", short: "Debian and Ubuntu", label: "Debian and Ubuntu", names: "Debian, Ubuntu", note: ".deb package",
      match: /_amd64\.deb$/i, command: (file) => `sudo apt install ./${file}` },
    { id: "rpm", short: "Fedora", label: "Fedora and openSUSE", names: "Fedora, openSUSE", note: ".rpm package, use zypper on openSUSE",
      match: /\.x86_64\.rpm$/i, command: (file) => `sudo dnf install ./${file}` },
    { id: "arch", label: "Arch Linux", names: "Arch", note: "pacman package",
      match: /\.pkg\.tar\.zst$/i, command: (file) => `sudo pacman -U ${file}` },
    { id: "tar", label: "Other distributions", names: "others", note: "Tarball with install script",
      match: /x86_64\.tar\.gz$/i, command: (file) => `tar xf ${file} && sudo ./${file.replace(/\.tar\.gz$/, "")}/install.sh` },
  ];

  const list = document.getElementById("downloads");
  const meta = document.getElementById("release-meta");
  const primary = document.getElementById("primary-download");
  const hint = document.getElementById("primary-hint");
  const phone = document.getElementById("phone-download");

  const size = (bytes) => `${(bytes / 1048576).toFixed(1)} MB`;

  const el = (tag, attrs = {}, text) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function guessPackages() {
    const ua = navigator.userAgent;
    if (/Windows/i.test(ua)) return ["windows"];
    if (/Android|iPhone|iPad/i.test(ua) || !/Linux/i.test(ua)) return [];
    if (/Ubuntu|Debian/i.test(ua)) return ["deb", "appimage"];
    if (/Fedora/i.test(ua)) return ["rpm", "appimage"];
    return ["appimage"];
  }

  function find(systems, release) {
    return systems
      .map((s) => ({ ...s, asset: release.assets.find((a) => s.match.test(a.name)) }))
      .filter((s) => s.asset);
  }

  function row(item) {
    const li = el("li", { class: "download" });
    const text = el("div");
    text.append(
      el("a", { href: item.asset.browser_download_url }, item.label),
      el("span", { class: "file" }, `${item.note}: ${item.asset.name}`),
    );
    if (item.command) text.append(el("code", { class: "command" }, item.command(item.asset.name)));
    li.append(text, el("span", { class: "size" }, size(item.asset.size)));
    return li;
  }

  function linuxGroup(items, open) {
    const details = el("details", { id: "linux" });
    details.open = open;
    const summary = el("summary");
    const names = items.map((i) => i.names).join(", ").replace(/, ([^,]*)$/, " and $1");
    const text = el("span");
    text.append(el("span", { class: "group" }, "Linux"), el("span", { class: "file" }, names));
    summary.append(text, el("span", { class: "size" }, `${items.length} packages`));
    const ul = el("ul");
    ul.append(...items.map(row));
    details.append(summary, ul);
    const li = el("li");
    li.append(details);
    return li;
  }

  function render(release) {
    const windows = find(WINDOWS, release);
    let linux = find(LINUX, release);
    if (windows.length + linux.length === 0) {
      list.replaceChildren(el("p", { class: "error" }, "This release has no PC downloads yet."));
      return;
    }
    // Up to 0.6.0-beta.1, before the RPM, these two needed the FFmpeg 7 of the system.
    if (!linux.some((i) => i.id === "rpm")) {
      const older = {
        deb: { id: "debian-13", label: "Debian 13", names: "Debian 13" },
        tar: { note: "Tarball with install script, needs FFmpeg 7" },
      };
      linux = linux.map((i) => ({ ...i, ...older[i.id] }));
    }

    const guesses = guessPackages();
    const onLinux = guesses.includes("appimage");
    const ul = el("ul", { class: "downloads" });
    ul.append(...windows.map(row));
    if (linux.length > 0) ul.append(linuxGroup(linux, onLinux || location.hash === "#linux"));
    list.replaceChildren(ul);

    const date = new Date(release.published_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
    meta.replaceChildren(
      `Version ${release.tag_name.replace(/^v/, "")}, ${date}. `,
      el("a", { href: release.html_url }, "Release notes and checksums"),
      ".",
    );

    const mine = guesses.map((id) => [...windows, ...linux].find((i) => i.id === id)).find(Boolean);
    if (mine) {
      primary.href = mine.asset.browser_download_url;
      primary.querySelector("span").textContent = `Download for ${mine.short}`;
      hint.textContent = `${mine.note}, ${size(mine.asset.size)}. Other systems are listed below.`;
    } else if (onLinux && linux.length > 0) {
      primary.href = "#linux";
      primary.querySelector("span").textContent = "Choose a Linux package";
    }
  }

  function showError() {
    const box = el("div", { class: "error", role: "alert" });
    const p = el("p", {}, "The download list could not be loaded. ");
    p.append(el("a", { href: ALL }, "Open the releases on GitHub"), " or try again.");
    const retry = el("button", { type: "button", class: "button" }, "Try again");
    retry.addEventListener("click", load);
    box.append(p, retry);
    list.replaceChildren(box);
  }

  async function load() {
    const retry = list.querySelector("button");
    if (retry) retry.disabled = true;
    try {
      const res = await fetch(API, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) throw new Error(String(res.status));
      const release = (await res.json()).find((r) => !r.draft);
      if (!release) {
        const p = el("p", { class: "error" }, "No release has been published yet. ");
        p.append(el("a", { href: ALL }, "Check the releases page"), " later.");
        list.replaceChildren(p);
        return;
      }
      render(release);
    } catch {
      showError();
    }
  }

  // On a phone the app for the phone comes first.
  if (/Android/i.test(navigator.userAgent)) {
    primary.before(phone);
    phone.classList.remove("button-quiet");
    primary.classList.add("button-quiet");
  }

  addEventListener("hashchange", () => {
    const linux = document.getElementById("linux");
    if (linux && location.hash === "#linux") linux.open = true;
  });

  load();
})();
