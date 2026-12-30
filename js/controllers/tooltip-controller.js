/* data-tip="..." taşıyan her öğeye ipucu kutusu verir. */
AC.TooltipController = {
  init() {
    const view = AC.TooltipView;
    document.addEventListener("pointermove", e => {
      const target = e.target.closest("[data-tip]");
      target ? view.show(target.dataset.tip, e.clientX, e.clientY) : view.hide();
    });
    document.addEventListener("focusin", e => {
      if (!e.target.dataset.tip) return;
      const box = e.target.getBoundingClientRect();
      view.show(e.target.dataset.tip, box.left, box.bottom);
    });
    document.addEventListener("focusout", view.hide);
  }
};
