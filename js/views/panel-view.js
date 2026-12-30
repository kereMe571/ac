/* Sağdan açılan yan panel: harita veya slaytlar. */
AC.PanelView = (() => {
  const $ = selector => document.querySelector(selector);
  return {
    open(title, html, button) {
      $("#ptitle").textContent = title;
      $("#pbody").innerHTML = html;
      AC.LayoutView.restartAnimation($("#pbody"));
      button.classList.add("on");
      document.body.classList.add("open");
    },
    close() {
      document.body.classList.remove("open");
      document.querySelectorAll(".ac").forEach(button => button.classList.remove("on"));
    },
    slidesHtml: ui => `<div id="sbox"></div>
      <div class="sbtns"><button id="sp">${ui.prev}</button><span id="sc"></span><button id="sn">${ui.next}</button></div>`,
    showSlide([heading, text], index, total) {
      $("#sbox").innerHTML = `<div class="slide"><strong>${heading}</strong><p>${text}</p></div>`;
      $("#sc").textContent = `${index + 1} / ${total}`;
    }
  };
})();
