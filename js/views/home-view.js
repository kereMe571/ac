/* Ana sayfa: başlık ve zaman çizelgesi. */
AC.HomeView = (() => {
  const {start, end, limit, eraYears} = AC.config;
  const {x, width, limitPercent} = AC.TimelineModel;

  function ticks() {
    let html = "";
    for (let year = start; year <= end; year += 10) {
      const big = year % 50 === 0;
      html += `<div class="tick ${big ? "" : "minor"}" style="left:${x(year)}px"><span style="${big ? "" : "font-size:12px;top:14px"}">${year}</span></div>`;
    }
    return html;
  }

  const eras = ui => eraYears.map((year, i) =>
    `<div class="era" style="left:${x(year)}px">${ui.eras[i]}</div>`).join("");

  function card(event, ui, pick) {
    const left = x(event.year), locked = !event.open, above = event.row < 215;
    const span = event.end ? `<div class="span" style="left:${left}px;width:${x(event.end) - left}px"></div>` : "";
    return `${span}<div class="stem" style="left:${left}px;top:${above ? event.row + 55 : 215}px;height:${above ? 160 - event.row : event.row - 215}px"></div>
      <div class="dot ${locked ? "locked" : ""}" style="left:${left}px"></div>
      <button class="ev ${locked ? "locked" : ""}" data-id="${event.id}" style="left:${left}px;top:${event.row}px" aria-disabled="${locked}" data-tip="${locked ? ui.locked : ui.open}">
      <b>${locked ? "🔒 " : ""}${pick(event.title)}</b><small>${pick(event.date)}${locked ? " · " + ui.soon : ""}</small></button>`;
  }

  function lockedArea(ui) {
    const locks = [1900, 1920, 1940, 1960, 1980, 2000].map(year =>
      `<i style="left:${x(year) - x(limit)}px">🔒</i>`).join("");
    return `<div class="veil" data-tip="${ui.locked}" style="left:${x(limit)}px"><div>🔒 ${limit}–${end}<br>${ui.dev}</div>${locks}</div>`;
  }

  return {
    html: ({ui, events, pick}) => `
      <section class="hero"><h1>THE AMERICAN CHRONICLE</h1><div class="stars">★★★★★</div><p>${ui.sub}</p></section>
      <div id="tl" tabindex="0" role="region" aria-label="${ui.home} ${start}–${end}">
        <div id="track" style="width:${width}px"><div class="axis"></div>${ticks()}${eras(ui)}${events.map(event => card(event, ui, pick)).join("")}${lockedArea(ui)}</div>
      </div>
      <div class="controls">
        <button id="go-l" aria-label="${ui.left}">‹</button>
        <div id="mini">
          <div class="open" style="width:${limitPercent}%"></div>
          <div class="shut" style="width:${100 - limitPercent}%" data-tip="${ui.locked}">🔒 ${limit}–${end}</div>
          <div id="window"></div>
        </div>
        <button id="go-r" aria-label="${ui.right}">›</button>
      </div>
      <p class="hint">${ui.hint}</p><br>`,

    // Çizelgeyi kaydırır ve alttaki küçük göstergeyi günceller.
    move(position) {
      const viewWidth = document.querySelector("#tl").clientWidth;
      const marker = document.querySelector("#window");
      document.querySelector("#track").style.transform = `translateX(${-position}px)`;
      marker.style.left = position / width * 100 + "%";
      marker.style.width = Math.min(100, viewWidth / width * 100) + "%";
    }
  };
})();
