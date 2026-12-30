/* Seçili dil. Tarayıcıda hatırlanır. */
AC.LanguageModel = (() => {
  const {translations, config} = AC;
  const read = () => { try { return localStorage.getItem("lang"); } catch (e) { return null; } };
  const write = value => { try { localStorage.setItem("lang", value); } catch (e) {} };

  const saved = read();
  let current = Object.keys(translations).includes(saved) ? saved : config.defaultLang;

  return {
    get current() { return current; },
    all: () => Object.keys(translations).map(code => ({code, name: translations[code].name})),
    set(code) { current = code; write(code); },
    // Arayüz metinleri; çevirisi eksik olanlar varsayılan dilden gelir.
    ui: () => ({...translations[config.defaultLang], ...translations[current]}),
    // Olaylardaki {en:..., tr:...} alanından seçili dili alır.
    pick: field => field[current] ?? field[config.defaultLang]
  };
})();
