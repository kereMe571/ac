/* Çizelge hesapları: yıl -> piksel ve kalınan yer. */
AC.TimelineModel = (() => {
  const {start, end, limit, pxPerYear, padding} = AC.config;
  const x = year => padding + (year - start) * pxPerYear;
  return {
    x,
    width: x(end) + padding,
    limitPercent: (limit - start) / (end - start) * 100,
    position: null,   // çizelgede kalınan yer (sayfalar arasında korunur)
    // Kilit sınırı en fazla ekranın %70'ine gelir; sonrası görünür ama gidilemez.
    clamp: (value, viewWidth) => Math.min(Math.max(0, x(limit) - viewWidth * .7), Math.max(0, value))
  };
})();
