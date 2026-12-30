/* Çizelgeyi sürükleme, tekerlek, klavye, oklar ve küçük gösterge ile gezdirir. */
AC.TimelineController = (() => {
  const model = AC.TimelineModel;

  function init() {
    const timeline = document.querySelector("#tl");
    const mini = document.querySelector("#mini");
    const moveTo = value => {
      model.position = model.clamp(value, timeline.clientWidth);
      AC.HomeView.move(model.position);
    };
    const moveBy = distance => moveTo(model.position + distance);
    const moveToYear = left => moveTo(left - timeline.clientWidth * .35);

    if (model.position === null) moveToYear(model.x(AC.config.startAt));
    else moveTo(model.position);

    const wasDragged = enableDragging(timeline, moveTo, moveBy);

    timeline.addEventListener("wheel", e => {
      const distance = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
      if (distance) { e.preventDefault(); moveBy(distance); }
    }, {passive: false});
    timeline.onkeydown = e => {
      if (e.key === "ArrowLeft") moveBy(-100);
      if (e.key === "ArrowRight") moveBy(100);
    };
    timeline.onscroll = () => timeline.scrollLeft = 0;
    window.onresize = () => { if (timeline.isConnected) moveBy(0); };

    document.querySelector("#go-l").onclick = () => moveBy(-500);
    document.querySelector("#go-r").onclick = () => moveBy(500);
    mini.onclick = e => {
      if (e.target.classList.contains("shut")) return;
      const box = mini.getBoundingClientRect();
      moveTo((e.clientX - box.left) / box.width * model.width - timeline.clientWidth / 2);
    };

    timeline.querySelectorAll(".ev:not(.locked)").forEach(card => {
      card.onclick = e => { if (!(wasDragged() && e.detail)) location.hash = card.dataset.id; };
      card.onfocus = () => {
        if (!card.matches(":focus-visible")) return;
        timeline.scrollLeft = 0;
        moveToYear(parseFloat(card.style.left));
      };
    });
  }

  // Fareyle sürükleme ve bırakınca kayarak durma. "Sürüklendi mi?" bilgisini döndürür.
  function enableDragging(timeline, moveTo, moveBy) {
    let startX = 0, startPosition = 0, lastX = 0, speed = 0, down = false, moved = false, frame;

    timeline.onpointerdown = e => {
      if (e.button) return;
      cancelAnimationFrame(frame);
      down = true; moved = false; speed = 0;
      startX = lastX = e.clientX;
      startPosition = model.position;
    };
    timeline.onpointermove = e => {
      if (!down) return;
      const distance = e.clientX - startX;
      if (!moved && Math.abs(distance) > 5) {
        moved = true;
        timeline.classList.add("drag");
        timeline.setPointerCapture(e.pointerId);
      }
      if (moved) { speed = lastX - e.clientX; lastX = e.clientX; moveTo(startPosition - distance); }
    };
    timeline.onpointerup = timeline.onpointercancel = () => {
      if (!down) return;
      down = false;
      timeline.classList.remove("drag");
      const glide = () => {
        speed *= .92;
        if (Math.abs(speed) > .5 && timeline.isConnected) { moveBy(speed); frame = requestAnimationFrame(glide); }
      };
      if (moved) glide();
    };
    return () => moved;
  }

  return {init};
})();
