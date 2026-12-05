// EDITA ESTE OBJETO para personalizar títulos, cartas, recuerdos y frases iniciales.
const NAVIDAD = {
  brand: "Pequeños momentos",
  navLetters: "Las cartas",
  navMoments: "Los momentos",
  navWishes: "Los deseos",
  headerCta: "Deja un deseo",
  heroEyebrow: "Una pausa para celebrar",
  heroTitleTop: "Un diciembre",
  heroTitleAccent: "para recordar",
  heroDescription: "Que la magia de estas fechas no esté solo en lo que encontramos bajo el árbol, sino en todo lo bonito que compartimos por el camino.",
  welcomeLabel: "Un mensaje para ti",
  welcomeHint: "Puedes editarlo y se guardará aquí",
  welcomeDefault: "Que esta Navidad te encuentre rodeado de aquello que hace bien al corazón.",
  heroButton: "Explorar las cartas",
  secondaryButton: "Leer los momentos",
  heroFootnote: "Hecho para compartir lo que de verdad importa.",
  artCaption: "un deseo, una luz",
  countdownLabel: "La Navidad llega en",
  daysLabel: "días",
  hoursLabel: "horas",
  minutesLabel: "min",
  secondsLabel: "seg",
  countdownNote: "Un poquito más cerca de los abrazos y los buenos deseos.",
  christmasDayNote: "¡Feliz Navidad! Que hoy esté lleno de momentos bonitos.",
  lettersEyebrow: "Palabras que abrigan",
  lettersTitle: "Una carta para ti",
  lettersIntro: "A veces, unas palabras sinceras son el regalo que más tiempo se queda. Elige una carta y compártela con alguien especial.",
  copyButton: "Copiar carta",
  copiedMessage: "Carta copiada. ¡Lista para compartir!",
  copyError: "No se pudo copiar. Selecciona y copia el texto manualmente.",
  nextButton: "Siguiente carta",
  letters: [
    {
      title: "Para quien siempre está",
      subtitle: "Un gracias de corazón",
      to: "Para ti, que haces hogar",
      heading: "Gracias por estar",
      paragraphs: [
        "En medio de tantas luces, planes y carreras, hay algo que siempre brilla más: saber que estás ahí. Gracias por escuchar incluso cuando no encuentro las palabras, por celebrar mis pequeñas victorias como si fueran enormes y por hacer que cualquier lugar se sienta un poquito más como casa.",
        "Ojalá esta Navidad te devuelva, multiplicado, todo el cariño que regalas sin darte cuenta. Que haya sobremesas largas, risas inesperadas y tiempo para disfrutar de quienes hacen bien al corazón.",
        "No necesito un regalo envuelto para saber lo afortunado que soy. Tenerte cerca ya es motivo suficiente para celebrar."
      ],
      signoff: "Con todo mi cariño, siempre."
    },
    {
      title: "Para volver a empezar",
      subtitle: "Un deseo para el año nuevo",
      to: "Para ti, que sigues adelante",
      heading: "Que lo bueno te encuentre",
      paragraphs: [
        "Este año tuvo días luminosos y otros que pidieron más paciencia de la que creíamos tener. Y aun así, aquí estamos: con historias que nos hicieron crecer y espacio en el corazón para todo lo que todavía puede llegar.",
        "Deseo que el nuevo año te traiga calma para escuchar lo que necesitas, valentía para ir por lo que sueñas y personas con quienes puedas ser tú, sin explicaciones. Que cada paso, incluso el más pequeño, te acerque a una vida que se sienta tuya.",
        "No hace falta tener todo resuelto para empezar de nuevo. Basta con llevar contigo un poco de esperanza y dar el siguiente paso."
      ],
      signoff: "Por todo lo bonito que viene."
    },
    {
      title: "Para alguien especial",
      subtitle: "Un abrazo en palabras",
      to: "Para ti, estés donde estés",
      heading: "La distancia no apaga el cariño",
      paragraphs: [
        "Aunque esta vez no podamos compartir la misma mesa, quería que supieras que estás presente en mis pensamientos y en esos recuerdos que siempre consiguen sacarme una sonrisa. Hay personas que saben acompañarnos incluso desde lejos, y tú eres una de ellas.",
        "Imagino que pronto habrá una charla pendiente, algo rico para compartir y ese abrazo que guardamos para cuando nos volvamos a encontrar. Mientras tanto, recibe estas palabras como un pequeño recordatorio: te quiero, te extraño y te deseo lo mejor.",
        "Que esta Navidad te regale momentos tranquilos, motivos para sonreír y la certeza de que aquí hay alguien pensando en ti."
      ],
      signoff: "Un abrazo enorme, hasta pronto."
    },
    {
      title: "Para toda la familia",
      subtitle: "Lo que nos une",
      to: "Para los míos",
      heading: "Nuestro lugar favorito",
      paragraphs: [
        "Cada familia tiene sus historias, sus bromas que nadie más entiende y sus maneras únicas de reunirse. La nuestra también. Y aunque cambien los años, las casas o las costumbres, hay algo que permanece: la alegría de encontrarnos y sentir que pertenecemos.",
        "Gracias por los platos compartidos, por las llamadas, por los consejos y por estar también en los días que no salen como esperamos. Lo cotidiano, cuando lo vivimos juntos, termina convirtiéndose en lo que más echamos de menos.",
        "Que nunca nos falten razones para volver a la mesa, escuchar las mismas anécdotas y crear recuerdos nuevos."
      ],
      signoff: "Con amor, hoy y todos los días."
    }
  ],
  momentsEyebrow: "Un álbum hecho de palabras",
  momentsTitle: "Lo que nos llevamos",
  momentsIntro: "No todos los recuerdos caben en una foto. Algunos viven en las cosas sencillas que queremos guardar un poquito más.",
  moments: [
    {
      date: "Un instante para agradecer",
      title: "La mesa compartida",
      text: "Alguien sirvió una taza más. La conversación se alargó y, por un rato, nadie miró el reloj. A veces, la felicidad tiene la forma sencilla de estar juntos."
    },
    {
      date: "Un deseo para el camino",
      title: "Lo que aún soñamos",
      text: "Guardamos los planes que nos ilusionan, sin exigirnos tener todas las respuestas hoy. El futuro también se construye con pasos pequeños y buenos compañeros."
    },
    {
      date: "Un propósito que sí importa",
      title: "Estar más presentes",
      text: "Escuchar un poco mejor, llamar sin motivo especial y hacer espacio para las personas que queremos. Que el cariño se note en lo cotidiano."
    }
  ],
  wishEyebrow: "Un lugar para lo que deseas",
  wishTitle: "Pide un deseo",
  wishDescription: "Escribe un deseo para esta Navidad, para el año que viene o para alguien que quieres. Este pequeño rincón lo guardará en tu navegador.",
  wishLabel: "Tu deseo o mensaje",
  wishPlaceholder: "Ojalá este año podamos...",
  addWishButton: "Guardar mi deseo",
  randomButton: "Sorpréndeme con una frase",
  wallTitle: "Nuestro muro de deseos",
  emptyWall: "Todavía no hay deseos. El primero puede ser el tuyo.",
  wishCountOne: "deseo guardado en este navegador",
  wishCountMany: "deseos guardados en este navegador",
  wishAdded: "Tu deseo ya está en el muro.",
  wishStorageError: "El deseo se muestra, pero no se pudo guardar en este navegador.",
  randomPhrases: [
    "Que nunca falte alguien con quien compartir la última galleta.",
    "Ojalá el año nuevo nos encuentre más cerca de lo que nos hace felices.",
    "Que haya salud, sobremesas largas y tiempo para quienes queremos.",
    "Paz para los días difíciles y alegría para celebrar los buenos.",
    "Que cada hogar encuentre un motivo pequeño para encender una luz.",
    "Este año, que nos sobren abrazos y nos falten las prisas.",
    "Que lo más bonito de estas fiestas sea todo lo que compartimos."
  ],
  footerText: "Un rincón para celebrar lo que nos une.",
  backTop: "Volver arriba"
};

const STORAGE_KEYS = {
  wishes: "pequenos-momentos-wishes",
  welcome: "pequenos-momentos-welcome"
};

function setCopy() {
  document.querySelectorAll("[data-copy]").forEach((element) => {
    const key = element.dataset.copy;
    if (Object.prototype.hasOwnProperty.call(NAVIDAD, key)) {
      element.textContent = NAVIDAD[key];
    }
  });
  document.title = `${NAVIDAD.heroTitleTop} ${NAVIDAD.heroTitleAccent} · ${NAVIDAD.brand}`;
  document.getElementById("welcome-input").value = readWelcome();
  document.getElementById("wish-input").placeholder = NAVIDAD.wishPlaceholder;
}

function readWelcome() {
  try {
    return localStorage.getItem(STORAGE_KEYS.welcome) || NAVIDAD.welcomeDefault;
  } catch (error) {
    console.warn("No se pudo leer el mensaje guardado en este navegador.", error);
    return NAVIDAD.welcomeDefault;
  }
}

function setupWelcome() {
  const input = document.getElementById("welcome-input");
  input.addEventListener("input", () => {
    try {
      localStorage.setItem(STORAGE_KEYS.welcome, input.value);
    } catch (error) {
      console.warn("No se pudo guardar el mensaje de bienvenida.", error);
    }
  });
}

function updateCountdown() {
  const now = new Date();
  const isChristmasDay = now.getMonth() === 11 && now.getDate() === 25;
  const year = now.getFullYear() + (now.getMonth() === 11 && now.getDate() > 25 ? 1 : 0);
  document.getElementById("countdown-year").textContent = year;

  if (isChristmasDay) {
    ["days", "hours", "minutes", "seconds"].forEach((id) => {
      document.getElementById(id).textContent = "00";
    });
    document.getElementById("countdown-note").textContent = NAVIDAD.christmasDayNote;
    return;
  }

  const target = new Date(year, 11, 25);
  const remaining = Math.max(0, target.getTime() - now.getTime());
  const seconds = Math.floor(remaining / 1000);
  const values = {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
  document.getElementById("countdown-note").textContent = NAVIDAD.countdownNote;
}

let activeLetter = 0;

function renderLetterTabs() {
  const list = document.getElementById("letter-list");
  NAVIDAD.letters.forEach((letter, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "letter-tab";
    button.id = `letter-tab-${index}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "letter-message");
    button.setAttribute("aria-selected", String(index === activeLetter));
    button.innerHTML = `<span class="tab-number">${String(index + 1).padStart(2, "0")}</span><span class="tab-text"><span class="tab-title"></span><span class="tab-subtitle"></span></span>`;
    button.querySelector(".tab-title").textContent = letter.title;
    button.querySelector(".tab-subtitle").textContent = letter.subtitle;
    button.addEventListener("click", () => showLetter(index));
    list.appendChild(button);
  });
}

function showLetter(index) {
  activeLetter = (index + NAVIDAD.letters.length) % NAVIDAD.letters.length;
  const letter = NAVIDAD.letters[activeLetter];
  document.querySelectorAll(".letter-tab").forEach((tab, tabIndex) => {
    tab.setAttribute("aria-selected", String(tabIndex === activeLetter));
  });
  document.getElementById("letter-number").textContent = `Carta ${String(activeLetter + 1).padStart(2, "0")} / ${String(NAVIDAD.letters.length).padStart(2, "0")}`;
  document.getElementById("letter-to").textContent = letter.to;
  document.getElementById("letter-title").textContent = letter.heading;
  document.getElementById("letter-message").textContent = letter.paragraphs.join("\n\n");
  document.getElementById("letter-signoff").textContent = letter.signoff;
  document.getElementById("copy-status").textContent = "";
}

function getLetterText(letter) {
  return `${letter.to}\n\n${letter.heading}\n\n${letter.paragraphs.join("\n\n")}\n\n${letter.signoff}`;
}

async function copyCurrentLetter() {
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(getLetterText(NAVIDAD.letters[activeLetter]));
    status.textContent = NAVIDAD.copiedMessage;
  } catch (error) {
    status.textContent = NAVIDAD.copyError;
    console.warn("No se pudo copiar la carta al portapapeles.", error);
  }
}

function renderMoments() {
  const timeline = document.getElementById("timeline");
  NAVIDAD.moments.forEach((moment) => {
    const card = document.createElement("article");
    card.className = "moment-card";
    card.innerHTML = '<span class="moment-dot" aria-hidden="true"></span><p class="moment-meta"></p><h3></h3><p class="moment-text"></p>';
    card.querySelector(".moment-meta").textContent = moment.date;
    card.querySelector("h3").textContent = moment.title;
    card.querySelector(".moment-text").textContent = moment.text;
    timeline.appendChild(card);
  });
}

function readWishes() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.wishes) || "[]");
    return Array.isArray(stored)
      ? stored.filter((wish) => wish && typeof wish.text === "string" && typeof wish.date === "string").slice(0, 60)
      : [];
  } catch (error) {
    console.warn("No se pudieron leer los deseos guardados.", error);
    return [];
  }
}

let wishes = readWishes();

function saveWishes() {
  try {
    localStorage.setItem(STORAGE_KEYS.wishes, JSON.stringify(wishes));
    return true;
  } catch (error) {
    console.warn("No se pudieron guardar los deseos en este navegador.", error);
    return false;
  }
}

function renderWishes() {
  const wall = document.getElementById("wish-wall");
  const total = document.getElementById("wish-total");
  wall.replaceChildren();
  total.textContent = `${wishes.length} ${wishes.length === 1 ? NAVIDAD.wishCountOne : NAVIDAD.wishCountMany}`;
  if (wishes.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-wall";
    empty.textContent = NAVIDAD.emptyWall;
    wall.appendChild(empty);
    return;
  }

  wishes.forEach((wish) => {
    const item = document.createElement("article");
    item.className = "wish-item";
    const message = document.createElement("p");
    message.textContent = wish.text;
    const date = document.createElement("span");
    date.textContent = wish.date;
    item.append(message, date);
    wall.appendChild(item);
  });
}

function setupWishForm() {
  const form = document.getElementById("wish-form");
  const input = document.getElementById("wish-input");
  const counter = document.getElementById("character-count");
  input.addEventListener("input", () => {
    counter.textContent = `${input.value.length} / 240`;
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }

    wishes.unshift({
      text: text.slice(0, 240),
      date: new Intl.DateTimeFormat("es", { day: "numeric", month: "short", year: "numeric" }).format(new Date())
    });
    wishes = wishes.slice(0, 60);
    const saved = saveWishes();
    renderWishes();
    document.getElementById("wish-status").textContent = saved ? NAVIDAD.wishAdded : NAVIDAD.wishStorageError;
    input.value = "";
    counter.textContent = "0 / 240";
    input.focus();
  });

  document.getElementById("random-wish").addEventListener("click", () => {
    const phrase = NAVIDAD.randomPhrases[Math.floor(Math.random() * NAVIDAD.randomPhrases.length)];
    input.value = phrase;
    counter.textContent = `${phrase.length} / 240`;
    input.focus();
  });
}

function setupSnow() {
  const canvas = document.getElementById("snow");
  const context = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!context || reducedMotion.matches) {
    canvas.hidden = true;
    return;
  }

  let width = 0;
  let height = 0;
  let flakes = [];
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    flakes = Array.from({ length: Math.min(75, Math.floor(width / 16)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.6 + .4,
      speed: Math.random() * .55 + .2,
      drift: (Math.random() - .5) * .35
    }));
  };
  const draw = () => {
    context.clearRect(0, 0, width, height);
    context.fillStyle = "rgba(241, 244, 224, .66)";
    flakes.forEach((flake) => {
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
      flake.y += flake.speed;
      flake.x += flake.drift;
      if (flake.y > height + 4) {
        flake.y = -4;
        flake.x = Math.random() * width;
      }
      if (flake.x < -5) flake.x = width + 5;
      if (flake.x > width + 5) flake.x = -5;
    });
    window.requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener("resize", resize);
  window.requestAnimationFrame(draw);
}

setCopy();
setupWelcome();
updateCountdown();
window.setInterval(updateCountdown, 1000);
renderLetterTabs();
showLetter(0);
document.getElementById("copy-letter").addEventListener("click", copyCurrentLetter);
document.getElementById("next-letter").addEventListener("click", () => showLetter(activeLetter + 1));
renderMoments();
renderWishes();
setupWishForm();
setupSnow();
