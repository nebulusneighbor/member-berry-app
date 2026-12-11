// Tiny, safe markdown subset for card text: paragraphs, fenced code, inline
// code, **bold**, *italic*, [links](https://…), - / 1. lists, | pipe | tables |, plus block
// images (`![caption](media/…)`) and 3D viewers (`::3d model key=value`).
// Everything is HTML-escaped first; no raw HTML passes through.

import { parseImageLine, parseModelLine } from "../core/media.js";

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function inline(s: string): string {
  const codes: string[] = [];
  let out = escapeHtml(s).replace(/`([^`]+)`/g, (_, c) => {
    codes.push(c);
    return `\u0000${codes.length - 1}\u0000`;
  });
  out = out
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/~~([^~]+)~~/g, "<del>$1</del>")
    .replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\w)/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[Number(i)]}</code>`);
}

export function renderMarkdown(src: string): string {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  let para: string[] = [];
  let list: { type: "ul" | "ol"; items: string[] } | null = null;

  const flushPara = () => {
    if (para.length) html.push(`<p>${inline(para.join(" "))}</p>`);
    para = [];
  };
  const flushList = () => {
    if (list) html.push(`<${list.type}>${list.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${list.type}>`);
    list = null;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fence = line.match(/^\s*```(\w*)/);
    if (fence) {
      flushPara();
      flushList();
      const body: string[] = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) body.push(lines[i++]);
      const lang = fence[1] ? ` data-lang="${escapeHtml(fence[1])}"` : "";
      html.push(`<pre${lang}><code>${escapeHtml(body.join("\n"))}</code></pre>`);
      continue;
    }
    const img = /^\s*!\[/.test(line) ? parseImageLine(line) : null;
    if (img) {
      flushPara();
      flushList();
      const cap = img.alt ? `<figcaption>${inline(img.alt)}</figcaption>` : "";
      html.push(
        `<figure class="figure"><img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy" data-zoom>${cap}</figure>`,
      );
      continue;
    }
    const model = /^\s*::3d\b/.test(line) ? parseModelLine(line) : null;
    if (model) {
      flushPara();
      flushList();
      html.push(
        `<div class="viewer3d" data-model="${escapeHtml(model.model)}" data-params="${escapeHtml(JSON.stringify(model.params))}">` +
          `<div class="viewer3d-placeholder">Loading 3D view…</div></div>`,
      );
      continue;
    }
    // Pipe table: a | row | followed by a |---|---| separator line.
    if (/^\s*\|.*\|\s*$/.test(line) && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1] ?? "")) {
      flushPara();
      flushList();
      const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));
      const head = cells(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(cells(lines[i++]));
      i--;
      html.push(
        `<div class="table-wrap"><table><thead><tr>${head.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>` +
          rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("") +
          `</tbody></table></div>`,
      );
      continue;
    }
    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    const ol = line.match(/^\s*\d+\.\s+(.*)$/);
    if (ul || ol) {
      flushPara();
      const type = ul ? "ul" : "ol";
      if (!list || list.type !== type) {
        flushList();
        list = { type, items: [] };
      }
      list.items.push((ul ?? ol)![1]);
      continue;
    }
    if (!line.trim()) {
      flushPara();
      flushList();
      continue;
    }
    if (list) {
      // continuation of the previous list item
      const l = list as { type: "ul" | "ol"; items: string[] };
      l.items[l.items.length - 1] += " " + line.trim();
      continue;
    }
    para.push(line.trim());
  }
  flushPara();
  flushList();
  return html.join("\n");
}
