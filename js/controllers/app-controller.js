/* Uygulamanın başlangıcı. Adresteki # kısmına göre sayfayı seçer:
   (boş) = ana sayfa, #about = hakkında, #olay-id = olay sayfası */
AC.AppController = (() => {
  const language = AC.LanguageModel, layout = AC.LayoutView;

  function render() {
    const route = location.hash.slice(1);
    const event = AC.EventModel.findOpen(route);
    const ui = language.ui(), pick = language.pick;

    AC.PanelController.close();
    AC.TooltipView.hide();
    layout.render({
      ui, route, lang: language.current, languages: language.all(),
      title: event && pick(event.title)
    });

    if (event) showEvent(event, ui, pick);
    else if (route === "about") layout.setPage(AC.AboutView.html({ui}));
    else {
      layout.setPage(AC.HomeView.html({ui, pick, events: AC.EventModel.all()}));
      AC.TimelineController.init();
    }
  }

  function showEvent(event, ui, pick) {
    layout.setPage(AC.EventView.html({event, ui, pick}));
    document.querySelectorAll(".back").forEach(button => button.onclick = () => location.hash = "");
    document.querySelectorAll(".ac").forEach(button =>
      button.onclick = () => AC.PanelController.open(event.panels[button.dataset.panel], button));
    scrollTo(0, 0);
  }

  function init() {
    AC.PanelController.init();
    AC.TooltipController.init();
    document.querySelector("#n-home").onclick = () => location.hash = "";
    document.querySelector("#n-about").onclick = () => location.hash = "about";
    document.addEventListener("click", e => {
      const code = e.target.dataset.lang;
      if (code) { language.set(code); render(); }
    });
    window.addEventListener("hashchange", render);
    render();
  }

  return {init};
})();

AC.AppController.init();
