
// =========================
// NCC LUXURY — CONFIGURATION
// =========================

const config = {
    companyName: "NCC LUXURY",
    whatsappNumber: "",
    demoMode: true
};

// =========================
// BOOKING FORM
// =========================

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const pickup = document.getElementById("pickup").value;
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const passengers = document.getElementById("passengers").value;
    const vehicle = document.getElementById("vehicle").value;
    const name = document.getElementById("name").value;
    const notes = document.getElementById("notes").value;

    const message = `
🚘 RICHIESTA TRANSFER — ${config.companyName}

👤 Cliente: ${name}
📍 Partenza: ${pickup}
🏁 Destinazione: ${destination}
📅 Data: ${date}
🕒 Ora: ${time}
👥 Passeggeri: ${passengers}
🚘 Veicolo: ${vehicle}
📝 Note: ${notes || "Nessuna"}

Vorrei ricevere un preventivo.
    `.trim();

    // DEMO MODE

    if (config.demoMode || !config.whatsappNumber) {
        alert("MODALITÀ DEMO\n\n" + message);
        return;
    }

    // WHATSAPP

    const whatsappURL =
        `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});

// =========================
// BOOKING DATE
// =========================

const dateInput = document.getElementById("date");

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;

// =========================
// VEHICLE SELECTION
// =========================

const fleetButtons = document.querySelectorAll(".fleet-btn");

fleetButtons.forEach((button, index) => {

    button.addEventListener("click", function () {

        document.getElementById("vehicle").selectedIndex = index + 1;

    });

});

// WHATSAPP FLOATING BUTTON

document.getElementById("whatsappButton")
    .addEventListener("click", function () {

        if (config.demoMode || !config.whatsappNumber) {
            alert("WhatsApp — modalità demo");
            return;
        }

        const message = "Buongiorno, vorrei informazioni sul servizio NCC.";

        window.open(
            `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`,
            "_blank",
            "noopener,noreferrer"
        );

    });


// =========================
// LANGUAGE SWITCHER
// =========================

const translations = [
    ["Il tuo viaggio.", "Your journey."],
    ["Il nostro prestigio.", "Our prestige."],
    ["Autista privato a Milano, Malpensa, Como e Varese.",
     "Private chauffeur in Milan, Malpensa, Como and Varese."],

    ["Prenota ora", "Book now"],
    ["Servizi", "Services"],
    ["Flotta", "Fleet"],

    ["I nostri servizi", "Our services"],
    ["Eleganza, comfort e professionalità in ogni viaggio.",
     "Elegance, comfort and professionalism on every journey."],

    ["Transfer Aeroportuali", "Airport Transfers"],
    ["Transfer privati da e per Milano Malpensa, Linate e Bergamo.",
     "Private transfers to and from Malpensa, Linate and Bergamo."],

    ["Trasporto executive per aziende, meeting ed eventi professionali.",
     "Executive transportation for companies, meetings and corporate events."],

    ["Autista Privato", "Private Chauffeur"],
    ["Un servizio personalizzato per i tuoi spostamenti privati e viaggi esclusivi.",
     "A personalised service for your private and exclusive journeys."],

    ["Transfer a Lunga Distanza", "Long Distance Transfers"],
    ["Viaggi confortevoli tra Milano, Como, Varese e altre destinazioni.",
     "Comfortable journeys between Milan, Como, Varese and other destinations."],

    ["Richiedi un preventivo", "Request a quote"],

    ["La nostra flotta", "Our fleet"],
    ["Veicoli prestigiosi per un'esperienza di viaggio esclusiva.",
     "Prestigious vehicles for an exclusive travel experience."],

    ["Spazio, comfort e versatilità per famiglie, gruppi e viaggi business.",
     "Space, comfort and versatility for families, groups and business travel."],

    ["Eleganza e comfort per trasferimenti professionali e viaggi privati.",
     "Elegance and comfort for business transfers and private journeys."],

    ["Prestigio, raffinatezza e massimo comfort per i tuoi viaggi esclusivi.",
     "Prestige, refinement and exceptional comfort for exclusive journeys."],

    ["Prenota il tuo transfer", "Book your transfer"],
    ["Richiedi un preventivo personalizzato.", "Request a personalised quote."],

    ["Partenza", "Pickup location"],
    ["Destinazione", "Destination"],
    ["Data", "Date"],
    ["Ora", "Time"],
    ["Passeggeri", "Passengers"],
    ["Veicolo", "Vehicle"],
    ["Seleziona veicolo", "Select vehicle"],
    ["Nome e cognome", "Full name"],
    ["Richieste aggiuntive", "Additional requests"],
    ["Richiedi preventivo via WhatsApp", "Request a quote via WhatsApp"],

    ["Indirizzo o aeroporto", "Address or airport"],
    ["Indirizzo di destinazione", "Destination address"],
    ["Il tuo nome", "Your name"],
    ["Numero del volo, bagagli...", "Flight number, luggage..."]
];

const normalize = text => text.replace(/\s+/g, " ").trim();

const translationMap = new Map(
    translations.map(([it, en]) => [normalize(it), en])
);

const translatableNodes = [];

const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT
);

while (walker.nextNode()) {

    const node = walker.currentNode;
    const original = normalize(node.nodeValue);

    if (translationMap.has(original)) {

        translatableNodes.push({
            node,
            italian: node.nodeValue,
            english: translationMap.get(original)
        });

    } else if (original === "Richiedi un preventivo →") {

        translatableNodes.push({
            node,
            italian: node.nodeValue,
            english: "Request a quote →"
        });
    }
}

const placeholders = Array.from(
    document.querySelectorAll("[placeholder]")
).map(element => ({
    element,
    italian: element.placeholder,
    english: translationMap.get(element.placeholder)
        || element.placeholder
}));

function setLanguage(language) {

    document.documentElement.lang = language;

    translatableNodes.forEach(item => {
        item.node.nodeValue = language === "en"
            ? item.english
            : item.italian;
    });

    placeholders.forEach(item => {
        item.element.placeholder = language === "en"
            ? item.english
            : item.italian;
    });

    document.getElementById("langIT")
        .classList.toggle("active", language === "it");

    document.getElementById("langEN")
        .classList.toggle("active", language === "en");

    try {
        localStorage.setItem("nccLanguage", language);
    } catch (error) {
        // Storage unavailable
    }
}

document.getElementById("langIT")
    .addEventListener("click", () => setLanguage("it"));

document.getElementById("langEN")
    .addEventListener("click", () => setLanguage("en"));

let savedLanguage = "it";

try {
    savedLanguage = localStorage.getItem("nccLanguage") || "it";
} catch (error) {
    // Default language
}

setLanguage(savedLanguage === "en" ? "en" : "it");


// =========================
// PREMIUM FOOTER ANIMATION
// =========================

const animatedFooterItems = document.querySelectorAll(`
    .footer-brand > a,
    .footer-brand > p,
    .footer-column > h3,
    .footer-column > a,
    .footer-column > span,
    .footer-bottom > p,
    .footer-bottom > a
`);

if (
    "IntersectionObserver" in window &&
    !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
) {

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                } else {
                    entry.target.classList.remove("show");
                }

            });

        },
        {
            threshold: 0.05
        }
    );

    animatedFooterItems.forEach((element, index) => {

        element.classList.add("footer-animate");

        element.style.setProperty(
            "--delay",
            `${(index % 5) * 0.1}s`
        );

        observer.observe(element);

    });

}




// =========================
// PREMIUM DOT CURSOR
// =========================

const cursorDot = document.querySelector(".cursor-dot");

if (
    cursorDot &&
    window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    ).matches
) {

    document.body.classList.add("cursor-ready");

    document.addEventListener("mousemove", (event) => {

        cursorDot.style.transform =
            `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;

        document.body.classList.toggle(
            "cursor-visible",
            !event.target.closest("input, textarea, select")
        );

        cursorDot.classList.toggle(
            "hover",
            Boolean(event.target.closest("a, button"))
        );

    });

    document.addEventListener("mousedown", () => {
        cursorDot.classList.add("click");
    });

    window.addEventListener("mouseup", () => {
        cursorDot.classList.remove("click");
    });

    document.documentElement.addEventListener("mouseleave", () => {
        document.body.classList.remove("cursor-visible");
    });

    window.addEventListener("blur", () => {
        document.body.classList.remove("cursor-visible");
        cursorDot.classList.remove("click");
    });
}



// =========================
// LUXURY TEXT SELECTION
// =========================

function updateSelectionHighlight() {

    document.querySelectorAll(".selection-highlight")
        .forEach(element => element.remove());

    const selection = window.getSelection();

    if (!selection ||
        selection.isCollapsed ||
        !selection.rangeCount) {
        return;
    }

    const range = selection.getRangeAt(0);

    const rectangles = range.getClientRects();

    for (const rect of rectangles) {

        if (!rect.width || !rect.height) continue;

        const highlight = document.createElement("div");

        highlight.className = "selection-highlight";
        highlight.setAttribute("aria-hidden", "true");

        Object.assign(highlight.style, {
            left: `${rect.left}px`,
            top: `${rect.top}px`,
            width: `${rect.width}px`,
            height: `${rect.height}px`
        });

        document.body.appendChild(highlight);
    }
}

document.addEventListener(
    "selectionchange",
    updateSelectionHighlight
);

window.addEventListener(
    "scroll",
    updateSelectionHighlight,
    { passive: true }
);

window.addEventListener(
    "resize",
    updateSelectionHighlight
);


