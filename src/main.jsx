import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import FizzExperience from "./FizzExperience";

const pages = import.meta.glob("./pages/*.json");
const container = document.getElementById("react-root");

async function start() {
  const load = pages["./pages/" + container.dataset.page + ".json"];
  if (!load) throw new Error("Page introuvable");
  const { default: page } = await load();
  // Keep navigation on the local pages, including direct links and browser history.
  window.addEventListener("click", event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    event.stopImmediatePropagation();
    if (url.pathname !== location.pathname || !url.hash) {
      event.preventDefault();
      location.assign(url.href);
    }
  }, true);
  flushSync(() => createRoot(container).render(<FizzExperience page={page} />));
  for (const entry of page.scripts) {
    const script = document.createElement("script");
    for (const [name, value] of Object.entries(entry.attrs)) script.setAttribute(name, value ?? "");
    script.textContent = entry.text;
    document.body.appendChild(script);
  }
  const runtime = document.createElement("script");
  runtime.type = "module";
  runtime.src = page.module;
  document.body.appendChild(runtime);
}
start().catch(console.error);
