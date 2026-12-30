/* Sayfanın sabit kısımları: üst menü, dil düğmeleri, alt bilgi. */
AC.LayoutView = {
  render({ui, lang, languages, route, title}) {
    const $ = selector => document.querySelector(selector);
    document.documentElement.lang = lang;
    document.title = (title ? title + " · " : "") + "The American Chronicle";
    $("#n-home").textContent = ui.home;
    $("#n-about").textContent = ui.about;
    $("#n-archive").textContent = ui.archive;
    $("#n-archive").title = ui.soonTip;
    $("#n-home").className = route === "" ? "on" : "";
    $("#n-about").className = route === "about" ? "on" : "";
    $("#foot").textContent = ui.foot;
    $("#close").setAttribute("aria-label", ui.close);
    document.querySelectorAll(".lang").forEach(box => {
      box.innerHTML = languages.map(({code, name}) =>
        `<button data-lang="${code}" class="${code === lang ? "on" : ""}">${name}</button>`).join("");
    });
  },

  // Sayfa içeriğini basar ve giriş animasyonunu yeniden başlatır.
  setPage(html) {
    const app = document.querySelector("#app");
    app.innerHTML = html;
    AC.LayoutView.restartAnimation(app);
  },

  restartAnimation(element) {
    element.style.animation = "none";
    element.offsetHeight;   // tarayıcıyı yeniden hesaplamaya zorlar
    element.style.animation = "";
  }
};
