/* Yan paneli açar, kapatır ve slaytları gezdirir. */
AC.PanelController = (() => {
  const view = AC.PanelView, language = AC.LanguageModel;

  function open(panel, button) {
    view.close();
    const title = language.pick(panel.title);
    if (panel.html) {
      view.open(title, panel.html(language.current), button);
    } else {
      view.open(title, view.slidesHtml(language.ui()), button);
      startSlides(language.pick(panel.slides));
    }
    // Panel açılınca sayfa daralır; tıklanan yazıyı görünür yere getir.
    setTimeout(() => scrollBy({top: button.getBoundingClientRect().top - innerHeight * .3, behavior: "smooth"}), 650);
  }

  function startSlides(slides) {
    let index = 0;
    const go = step => {
      index = (index + step + slides.length) % slides.length;
      view.showSlide(slides[index], index, slides.length);
    };
    document.querySelector("#sp").onclick = () => go(-1);
    document.querySelector("#sn").onclick = () => go(1);
    go(0);
  }

  return {
    open,
    close: view.close,
    init() {
      document.querySelector("#close").onclick = view.close;
      document.addEventListener("keydown", e => { if (e.key === "Escape") view.close(); });
    }
  };
})();
