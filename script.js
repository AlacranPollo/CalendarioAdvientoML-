/*
===============================================================================
                         FUNCIONAMIENTO DEL CALENDARIO
===============================================================================

Los mensajes, fotografías y canciones iniciales se editan en cartas.js.
Este archivo controla el calendario, los sobres, las ventanas y el editor.

MODO_PRUEBA:
- true  = permite abrir los 24 días.
- false = desbloquea los días según la fecha de diciembre de 2026.

MODO_EDICION:
- true  = muestra el botón para personalizar el calendario.
- false = oculta el editor para la versión que verá ella.

IMPORTANTE:
Los cambios del editor se guardan en el navegador actual.
Para que los cambios aparezcan en otros dispositivos, modifica cartas.js
(o coloca allí las rutas de tus archivos) y vuelve a publicar la página.
===============================================================================
*/

const MODO_PRUEBA = false;
const MODO_EDICION = false;

const DATA_KEY = "adviento24-data-publicado-v5";
const OPENED_KEY = "adviento24-opened-publicado-v5";

const $ = (id) => document.getElementById(id);

let data = structuredClone(CARTAS);
let opened = [];
let current = 0;
let editing = false;

/*
Acomodo ORIGINAL del ZIP que enviaste:
- Cuadrícula de escritorio de 6 columnas por 6 filas.
- Días 1, 6, 13 y 24 ocupan dos espacios por dos.
- Los demás días ocupan un espacio por uno.
- En móvil, el CSS original reorganiza las tarjetas en cuatro columnas.

Cada posición se escribe como: [fila, columna, alto, ancho].
*/
const POSITIONS = [
    [1, 1, 2, 2],
    [1, 3, 1, 1],
    [1, 4, 1, 1],
    [2, 3, 1, 1],
    [2, 4, 1, 1],
    [1, 5, 2, 2],
    [3, 1, 1, 1],
    [3, 2, 1, 1],
    [3, 5, 1, 1],
    [3, 6, 1, 1],
    [4, 1, 1, 1],
    [4, 2, 1, 1],
    [3, 3, 2, 2],
    [4, 5, 1, 1],
    [4, 6, 1, 1],
    [5, 3, 1, 1],
    [5, 4, 1, 1],
    [5, 5, 1, 1],
    [5, 6, 1, 1],
    [6, 3, 1, 1],
    [6, 4, 1, 1],
    [6, 5, 1, 1],
    [6, 6, 1, 1],
    [5, 1, 2, 2]
];

function loadSavedData() {
    try {
        const savedData = JSON.parse(localStorage.getItem(DATA_KEY));
        const savedOpened = JSON.parse(localStorage.getItem(OPENED_KEY));

        // En la versión para regalar, cartas.js es la fuente principal.
        // Así, las actualizaciones del contenido no quedan ocultas por datos
        // antiguos guardados en el navegador. El editor conserva su guardado.
        if (
            MODO_EDICION &&
            Array.isArray(savedData) &&
            savedData.length === 24
        ) {
            data = savedData;
        }

        if (Array.isArray(savedOpened)) {
            opened = savedOpened;
        }
    } catch (error) {
        console.warn("No se pudieron recuperar los datos guardados.", error);
    }
}

function saveAll() {
    try {
        localStorage.setItem(DATA_KEY, JSON.stringify(data));
        localStorage.setItem(OPENED_KEY, JSON.stringify(opened));
    } catch (error) {
        alert(
            "No se pudieron guardar los cambios. " +
            "Prueba con una fotografía de menor tamaño."
        );
        console.error(error);
    }
}

function currentDay() {
    if (MODO_PRUEBA) {
        return 24;
    }

    const today = new Date();

    if (
        today.getFullYear() === 2026 &&
        today.getMonth() === 11
    ) {
        return today.getDate();
    }

    return 0;
}

function createEnvelope() {
    const envelope = document.createElement("span");
    envelope.className = "envelope-art";

    const parts = [
        "envelope-back",
        "envelope-flap",
        "envelope-seal",
        "envelope-bow"
    ];

    parts.forEach((className) => {
        const part = document.createElement("span");
        part.className = className;
        envelope.append(part);
    });

    return envelope;
}

function render() {
    const calendar = $("calendar");
    calendar.innerHTML = "";

    data.forEach((day, index) => {
        const dayNumber = index + 1;
        const locked = dayNumber > currentDay();
        const wasOpened = opened.includes(dayNumber);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "day";

        if (wasOpened) {
            button.classList.add("opened");
        }

        if (dayNumber === 24) {
            button.classList.add("final");
        }

        button.disabled = locked;
        button.setAttribute(
            "aria-label",
            `Día ${dayNumber}${locked ? ", próximamente" : ""}`
        );

        // Limpia posiciones anteriores al cambiar entre escritorio y móvil.
        button.style.gridRow = "";
        button.style.gridColumn = "";

        // Aplica el mosaico original únicamente en pantallas de escritorio.
        if (window.matchMedia("(min-width: 651px)").matches) {
            const [row, column, rowSpan, columnSpan] = POSITIONS[index];

            button.style.gridRow = `${row} / span ${rowSpan}`;
            button.style.gridColumn = `${column} / span ${columnSpan}`;
        }

        const number = document.createElement("span");
        number.className = "num";
        number.textContent = String(dayNumber).padStart(2, "0");

        const symbol = document.createElement("span");
        symbol.className = "symbol";
        symbol.textContent = locked
            ? "✧"
            : wasOpened
                ? "♡"
                : dayNumber === 24
                    ? "✦"
                    : "✿";

        const hint = document.createElement("span");
        hint.className = "hint";
        hint.textContent = locked
            ? "próximamente"
            : wasOpened
                ? "descubierto"
                : "abrir";

        // Se conserva la ilustración original del sobre.
        button.append(
            createEnvelope(),
            number,
            symbol,
            hint
        );

        button.addEventListener("click", () => {
            if (locked) {
                return;
            }

            button.classList.add("is-opening");

            window.setTimeout(() => {
                openDay(index);
            }, 350);
        });

        calendar.append(button);
    });
}

function isSafeSongSource(value) {
    // Permite archivos MP3 locales dentro de assets/audios/.
    if (value.startsWith("assets/audios/") && !value.includes("..")) {
        return true;
    }

    // También permite enlaces externos seguros.
    try {
        return new URL(value).protocol === "https:";
    } catch {
        return false;
    }
}

function openDay(index) {
    current = index;

    const day = data[index];
    const dayNumber = index + 1;

    $("modalKicker").textContent =
        `DÍA ${String(dayNumber).padStart(2, "0")} · ` +
        (day.type || "UN DETALLE").toUpperCase();

    $("modalTitle").textContent = day.title || "Para ti ♡";
    $("modalCopy").textContent = day.text || "";

    const photo = $("modalPhoto");

    if (day.photo) {
        photo.src = day.photo;
        photo.style.display = "block";
    } else {
        photo.removeAttribute("src");
        photo.style.display = "none";
    }

    const song = $("modalSong");
    song.replaceChildren();

    if (day.song && isSafeSongSource(day.song)) {
        const name = document.createElement("strong");
        name.textContent = day.songName || "Una canción para ti";

        song.append("♫ ", name);

        if (day.song.startsWith("assets/audios/")) {
            const audio = document.createElement("audio");
            audio.controls = true;
            audio.preload = "none";
            audio.src = day.song;
            audio.className = "audio-player";

            song.append(document.createElement("br"), audio);
        } else {
            const link = document.createElement("a");
            link.href = day.song;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Escuchar canción ↗";

            song.append(
                document.createElement("br"),
                link
            );
        }

        song.style.display = "block";
    } else {
        song.style.display = "none";
    }

    $("finalMessage").textContent = dayNumber === 24
        ? "Este es el final, espero te haya gustado tu sopresa mi Estrellita \nMandame el cupon para que tengas tu sorpresa final ♡"
        : "";

    $("overlay").classList.add("show");
    $("overlay").setAttribute("aria-hidden", "false");

    opened = [...new Set([...opened, dayNumber])];

    saveAll();
    fillEditor(day);

    $("editor").classList.toggle(
        "show",
        MODO_EDICION && editing
    );

    render();
}

function fillEditor(day) {
    $("editType").value = day.type || "Cartita";
    $("editTitle").value = day.title || "";
    $("editText").value = day.text || "";
    $("editSong").value = day.song || "";
    $("editSongName").value = day.songName || "";
    $("editPhoto").value = "";
}

function closeModal() {
    $("overlay").classList.remove("show");
    $("overlay").setAttribute("aria-hidden", "true");
}

function toggleEditor() {
    if (!MODO_EDICION) {
        return;
    }

    editing = !editing;

    $("editToggle").textContent = editing
        ? "✓ Terminar de personalizar"
        : "✎ Personalizar calendario";

    if ($("overlay").classList.contains("show")) {
        $("editor").classList.toggle("show", editing);
    } else if (editing) {
        openDay(0);
    }
}

function saveDay(photoData = undefined) {
    const day = data[current];

    day.type = $("editType").value;
    day.title = $("editTitle").value.trim();
    day.text = $("editText").value;
    day.song = $("editSong").value.trim();
    day.songName = $("editSongName").value.trim();

    if (day.song && !isSafeSongSource(day.song)) {
        alert(
            "Usa un enlace HTTPS o una ruta dentro de assets/audios/."
        );
        return;
    }

    if (photoData !== undefined) {
        day.photo = photoData;
    }

    saveAll();
    openDay(current);
}

function handleSave() {
    const file = $("editPhoto").files[0];

    if (!file) {
        saveDay();
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Selecciona una imagen válida.");
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        saveDay(reader.result);
    };

    reader.onerror = () => {
        alert("No se pudo cargar la fotografía.");
    };

    reader.readAsDataURL(file);
}

function init() {
    loadSavedData();

    $("editToggle").style.display = MODO_EDICION
        ? "inline-block"
        : "none";

    $("editToggle").addEventListener("click", toggleEditor);
    $("close").addEventListener("click", closeModal);
    $("saveDay").addEventListener("click", handleSave);

    $("overlay").addEventListener("click", (event) => {
        if (event.target === $("overlay")) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    // Recalcula el mosaico si cambia el tamaño de la ventana.
    window.addEventListener("resize", render);

    render();
}

init();
