/* Fareyle üzerine gelince çıkan ipucu kutusu. */
AC.TooltipView = {
  show(text, x, y) {
    const tip = document.querySelector("#tip");
    tip.textContent = text;
    tip.style.display = "block";
    tip.style.left = Math.min(x + 14, innerWidth - 280) + "px";
    tip.style.top = y + 16 + "px";
  },
  hide() { document.querySelector("#tip").style.display = "none"; }
};
