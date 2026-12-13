(() => {
  "use strict";

  const es = document.documentElement.lang === "es";
  const locale = es ? "es-ES" : "en-GB";
  // Sunday through Saturday. The second value is the first mystery for the preview.
  const sets = es ? [
    ["Misterios gloriosos", "La Resurrección"],
    ["Misterios gozosos", "La Anunciación"],
    ["Misterios dolorosos", "La oración en el huerto"],
    ["Misterios luminosos", "El Bautismo de Jesús"]
  ] : [
    ["Glorious Mysteries", "The Resurrection"],
    ["Joyful Mysteries", "The Annunciation"],
    ["Sorrowful Mysteries", "The Agony in the Garden"],
    ["Luminous Mysteries", "The Baptism of Jesus"]
  ];
  const schedule = [0, 1, 2, 0, 3, 2, 1];
  const prayers = es ? [
    ["Padre nuestro", "Padre nuestro, que estás en el cielo, santificado sea tu Nombre. Venga a nosotros tu reino. Hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día. Perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden. No nos dejes caer en la tentación, y líbranos del mal. Amén."],
    ["Ave María", "Dios te salve, María, llena eres de gracia. El Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén."],
    ["Gloria", "Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén."]
  ] : [
    ["Our Father", "Our Father, who art in heaven, hallowed be thy name. Thy kingdom come, thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us. And lead us not into temptation, but deliver us from evil. Amen."],
    ["Hail Mary", "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."],
    ["Glory Be", "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen."]
  ];
  const find = selector => document.querySelector(selector);
  const picker = find(".day-picker");
  const first = find(".phone-start");
  const panel = find(".practice");
  const next = find(".advance");
  const back = find(".back");
  const begin = find(".begin");
  const reading = find(".prayer");
  const beads = find(".decade-beads");
  const today = new Date().getDay();
  const dayName = index => new Date(2024, 0, 7 + index).toLocaleDateString(locale, {weekday: "long"});
  const todayText = find(".phone-label").textContent;
  let selected = today;
  let step = 0;

  function selectDay(day) {
    selected = day;
    Array.from(picker.children).forEach(button => {
      button.setAttribute("aria-pressed", String(+button.value === day));
    });
    const name = dayName(day);
    const title = sets[schedule[day]][0];
    const label = day === today ? todayText : (es ? "Rosario del " : "Rosary for ") + name;
    find("#day-title").textContent = title;
    find("#day-label").textContent = day === today ? label + " · " + name : label;
    find(".phone-label").textContent = label;
    find(".phone-mystery").textContent = title;
    // Looking at another weekday must not interrupt an ongoing decade.
  }

  for (const day of [1, 2, 3, 4, 5, 6, 0]) {
    const button = document.createElement("button");
    button.type = "button";
    button.value = day;
    button.textContent = dayName(day).slice(0, 3);
    button.setAttribute("aria-label", dayName(day));
    if (day === today) button.setAttribute("aria-current", "date");
    button.addEventListener("click", () => selectDay(day));
    picker.append(button);
  }
  selectDay(today);
  picker.hidden = false;

  function showPrayer() {
    const [title, words] = prayers[step === 0 ? 0 : step === 11 ? 2 : 1];
    const count = step > 0 && step < 11 ? " · " + step + "/10" : "";
    reading.querySelector("strong").textContent = title + count;
    reading.querySelector("p").textContent = words;
    reading.scrollTop = 0;
    Array.from(beads.children).forEach((bead, i) => bead.classList.toggle("prayed", i < step));
    back.disabled = step === 0;
    next.textContent = step === 11 ? (es ? "Terminar" : "Finish") : (es ? "Siguiente" : "Next");
  }

  function close() {
    panel.hidden = true;
    first.hidden = false;
    begin.focus({ preventScroll: true });
  }

  for (let i = 0; i < 10; i++) beads.append(document.createElement("i"));
  begin.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    step = 0;
    first.hidden = true;
    panel.hidden = false;
    find(".intent").textContent = sets[schedule[selected]][1];
    showPrayer();
    reading.focus({ preventScroll: true });
  });
  next.addEventListener("click", () => {
    if (step === 11) return close();
    step++;
    showPrayer();
  });
  back.addEventListener("click", () => {
    if (step > 0) step--;
    showPrayer();
    if (back.disabled) next.focus({ preventScroll: true });
  });
  find(".exit-prayer").addEventListener("click", close);
  panel.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  // Keep fragment links to individual features useful on first load and on the same page.
  function openFeature() {
    const row = document.getElementById(location.hash.slice(1));
    if (row?.matches(".feature-list details")) row.open = true;
  }
  window.addEventListener("hashchange", openFeature);
  openFeature();
})();
