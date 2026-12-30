/* Tek bir olayın sayfası. */
AC.EventView = (() => {
  // Metindeki [[panelAdı|yazı]] kısımlarını yan paneli açan düğmeye çevirir.
  const withPanelLinks = text =>
    text.replace(/\[\[(\w+)\|(.+?)\]\]/g, '<button class="ac" data-panel="$1">$2</button>');

  return {
    html: ({event, ui, pick}) => `<article class="page">
      <button class="back">${ui.back}</button>
      <h1>${pick(event.title)}</h1>
      <p class="meta">${pick(event.date)} · ${pick(event.place)}</p>
      <figure class="art"><img src="${event.art}" alt=""><figcaption>${ui.artNote}</figcaption></figure>
      ${pick(event.sections).map(([heading, text]) => `<h2>${heading}</h2><p>${withPanelLinks(text)}</p>`).join("")}
      <h2>${ui.sources}</h2>
      <div class="sources">${event.sources.map(([name, url]) => `<a href="${url}" target="_blank" rel="noopener">${name} ↗</a>`).join("")}</div>
      <p style="margin-top:30px"><button class="back">${ui.back}</button></p>
    </article>`
  };
})();
