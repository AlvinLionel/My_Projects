const github = "https://github.com/AlvinLionel";
const mini = (folder) => github + "/My_Projects/tree/main/" + folder;

// Edit this list to update both the featured gallery and the project library.
const projects = [
    {
        id: "etracker", title: "ETracker", featured: true, type: "Application",
        category: "Local-first finance", image: "assets/reports_dark.webp",
        description: "An installable, local-first personal finance app for managing accounts, transactions, budgets, savings and subscriptions across desktop and Android.",
        detail: "ETracker brings everyday financial planning into a dedicated app built with React, Rust and Tauri. It targets Windows, Ubuntu/Linux and ARM64 Android. Its preview includes offline statement imports, review and balance reconciliation. Android device verification remains in progress, and device sync is not yet implemented.",
        highlights: ["Windows, Ubuntu/Linux and Android builds", "Budgets, savings and statement imports", "Local-first financial workflows"],
        stack: ["React", "TypeScript", "Rust", "Tauri", "SQLite"],
        source: github + "/ETracker", demo: "https://alvinlionel.github.io/ETracker/", demoLabel: "Project website"
    },
    {
        id: "sbg", title: "AWS SBG at CUK", featured: true, type: "Full-stack",
        category: "Student community", image: "assets/aws.png",
        description: "A student builder community platform for discovering events, forming teams and managing membership.",
        detail: "The web platform brings agendas, events, team invitations and member workflows together. Its Next.js frontend connects to an Express API backed by Prisma and PostgreSQL.",
        stack: ["Next.js", "TypeScript", "Express", "Prisma", "PostgreSQL"],
        source: "https://github.com/awssbgsytemscuk/AWS_SBG_CUK", demo: "https://awssbgatcuk.pages.dev/", demoLabel: "Visit site"
    },
    {
        id: "homex", title: "HomeX", featured: true, type: "Full-stack",
        category: "Marketplace", image: "assets/homeX.png",
        description: "A community marketplace where people can shop for home supplies from home, discover nearby services and list home products for resale.",
        detail: "HomeX brings shoppers and merchants together through product discovery, local map views, listings and merchant tools. The React client connects to a TypeScript Express API and MySQL database. Listings support direct contact. Online payments and in-app messaging are outside the current scope.",
        highlights: ["Home supplies and resale listings", "Local discovery and map views", "Merchant inventory workflows"],
        stack: ["React", "TypeScript", "Express", "MySQL", "Leaflet"],
        source: github + "/HomeDepo"
    },
    {
        id: "lockboxx", title: "LockBoxX", featured: true, type: "Application",
        category: "Security application", image: "assets/lbx.png",
        description: "A browser-based file security application that encrypts and decrypts text and major file types entirely on the user's device, without a server.",
        detail: "LockBoxX provides a client-side workspace for encrypting and decrypting files, including images, audio and video. Processing stays in the browser. The standalone frontend is built with React, TypeScript and Vite.",
        highlights: ["Client-side encryption and decryption", "Text, images, audio, video and files", "No server required for file processing"],
        stack: ["React", "TypeScript", "Vite"],
        source: github + "/LockBoxX", demo: "https://lockboxx.vercel.app/", demoLabel: "Visit site"
    },
    {
        id: "checkout", title: "M-Pesa Checkout", type: "Full-stack", category: "Payment prototype",
        image: "assets/checkout.png",
        description: "A checkout prototype connecting product records with the Daraja sandbox payment flow.",
        detail: "The Node.js API initiates STK Push requests and records transaction state in MySQL. The implementation uses the sandbox endpoint.",
        stack: ["JavaScript", "Express", "MySQL", "Daraja API"], source: mini("Checkout_page")
    },
    {
        id: "server", title: "Static Server", type: "Learning", category: "Backend exercise",
        description: "An event-driven Node.js server that serves files and records request and error events.",
        detail: "Built with Node's HTTP, filesystem, path and events modules to explore how a basic static file server works.",
        stack: ["Node.js", "JavaScript", "HTTP"], source: mini("Static_server")
    },
    {
        id: "weather", title: "Weather Dashboard", type: "Web", category: "API application",
        image: "assets/weatherpage.png",
        description: "A weather dashboard with city search, current conditions and forecast views.",
        detail: "A vanilla JavaScript interface renders weather data and location-based views. The layout takes inspiration from an existing weather dashboard.",
        stack: ["HTML", "CSS", "JavaScript", "REST API"], source: mini("WeatherPage")
    },
    {
        id: "todo", title: "To-do List", type: "Web", category: "Task manager",
        description: "A browser task list with pending, completed and deleted task views.",
        detail: "The interface supports task editing, search, restoration, local persistence and a theme toggle.",
        stack: ["HTML", "CSS", "JavaScript"], source: mini("To-doList")
    },
    {
        id: "bank", title: "Banking System", type: "Learning", category: "C simulation",
        description: "A console banking simulation for managing users and transaction records.",
        detail: "A procedural C exercise using structs, arrays and text files for persistence.",
        stack: ["C", "File I/O"], source: mini("Banking_system")
    },
    {
        id: "barber", title: "Barbershop Website", type: "Web", category: "Business website",
        description: "A simple website introducing a barbershop and its services.",
        detail: "A small static website focused on page structure and styling.",
        stack: ["HTML", "CSS"], source: mini("Barbershop_website")
    },
    {
        id: "catering", title: "Catering Website", type: "Web", category: "Business website",
        description: "A website presenting catering services to prospective customers.",
        detail: "A small web project combining frontend pages with a PHP service file.",
        stack: ["HTML", "CSS", "JavaScript", "PHP"], source: mini("Catering_website")
    },
    {
        id: "portfolio", title: "Portfolio Website", type: "Web", category: "Personal website",
        description: "This portfolio presents my projects, background and development toolkit.",
        detail: "A responsive, dependency-free site with a searchable project library and accessible project details.",
        stack: ["HTML", "CSS", "JavaScript"], source: mini("Portfolio")
    },
    {
        id: "fullstack", title: "Full-stack API Practice", type: "Learning", category: "Backend coursework",
        description: "A TypeScript backend exercise with product routes, services and database access.",
        detail: "The backend uses Express, PostgreSQL and Zod with separated controllers, services and repositories. The frontend is still a starter.",
        stack: ["TypeScript", "Express", "PostgreSQL", "Zod"], source: github + "/Programming/tree/main/fullstack"
    },
    {
        id: "restaurant", title: "Restaurant Website", type: "Learning", category: "Coursework",
        description: "An informational restaurant site with menu, events, locations and contact sections.",
        detail: "A student assignment in the Zindua coursework collection.",
        stack: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: "greeting", title: "Personal Details Page", type: "Learning", category: "Coursework",
        description: "A responsive form that saves a name and age and displays a personalized greeting.",
        detail: "The exercise uses browser storage, form handling and age calculation.",
        stack: ["HTML", "CSS", "JavaScript", "Local Storage"]
    },
    {
        id: "calories", title: "Daily Dish", type: "Learning", category: "Coursework",
        description: "A daily calorie log with food entries, totals and progress toward a daily goal.",
        detail: "The interface supports adding and removing entries and saving the log in browser storage.",
        stack: ["HTML", "CSS", "JavaScript", "Local Storage"]
    },
    {
        id: "students", title: "Student Records Exercise", type: "Learning", category: "Coursework",
        description: "A student registration and score-entry interface built with vanilla JavaScript.",
        detail: "The exercise covers input validation and in-memory records. Search is still in progress.",
        stack: ["HTML", "JavaScript"]
    },
    {
        id: "programming", title: "Programming Lab", type: "Learning", category: "Code collection",
        description: "A collection of programming exercises, experiments and coursework organized by language.",
        detail: "The collection spans C, HTML, CSS, JavaScript, PHP and SQL, with a separate full-stack API exercise.",
        stack: ["C", "JavaScript", "PHP", "SQL"], source: github + "/Programming"
    }
];

const featuredGrid = document.querySelector("#featured-grid");
const archiveList = document.querySelector("#archive-list");
const search = document.querySelector("#project-search");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
let activeFilter = "All";
let lastTrigger = null;

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function tagsFor(stack) {
    const list = element("ul", "tags");
    stack.forEach((tag) => list.append(element("li", "", tag)));
    return list;
}

function highlightsFor(highlights) {
    const list = element("ul", "project-highlights");
    highlights.forEach((highlight) => list.append(element("li", "", highlight)));
    return list;
}

function openProject(project, trigger) {
    lastTrigger = trigger;
    dialogContent.replaceChildren();
    if (project.image) {
        const image = element("img", "dialog-image");
        image.src = project.image;
        image.alt = project.title + " project preview";
        dialogContent.append(image);
    }
    dialogContent.append(element("p", "category", project.category));
    const title = element("h2", "", project.title);
    title.id = "dialog-title";
    dialogContent.append(title, element("p", "dialog-description", project.description));
    const detail = element("p", "dialog-description", project.detail);
    detail.style.marginTop = "10px";
    dialogContent.append(detail);
    if (project.highlights) dialogContent.append(highlightsFor(project.highlights));
    dialogContent.append(tagsFor(project.stack));
    const links = element("div", "dialog-links");
    function addLink(url, label, className) {
        const link = element("a", className, label + " ↗");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        links.append(link);
    }
    if (project.demo) addLink(project.demo, project.demoLabel || "Visit site", "button primary");
    if (project.source) addLink(project.source, "Source code", "button secondary");
    if (links.childElementCount) dialogContent.append(links);
    dialog.showModal();
}

function renderFeatured() {
    projects.filter((project) => project.featured).forEach((project, index) => {
        const card = element("article", "feature-card");
        const visual = element("div", "feature-image");
        if (project.image) {
            const image = element("img");
            image.src = project.image;
            image.alt = project.title + " project preview";
            image.loading = index > 1 ? "lazy" : "eager";
            visual.append(image);
        }
        visual.append(element("span", "image-index", "0" + (index + 1) + " / 04"));
        const body = element("div", "feature-body");
        body.append(element("p", "category", project.category), element("h3", "", project.title),
            element("p", "", project.description));
        if (project.highlights) body.append(highlightsFor(project.highlights));
        body.append(tagsFor(project.stack));
        const button = element("button", "detail-button", "View project ↗");
        button.type = "button";
        button.setAttribute("aria-label", "View " + project.title + " project banner and details");
        button.addEventListener("click", () => openProject(project, button));
        body.append(button);
        card.append(visual, body);
        featuredGrid.append(card);
    });
}

function renderArchive() {
    const query = search.value.trim().toLowerCase();
    const matches = projects.filter((project) => {
        const categoryMatches = activeFilter === "All" || project.type === activeFilter;
        const searchable = [project.title, project.category, project.type, project.description, ...project.stack].join(" ").toLowerCase();
        return categoryMatches && searchable.includes(query);
    });
    archiveList.replaceChildren();
    document.querySelector("#result-count").textContent = matches.length + " of " + projects.length + " projects";
    if (!matches.length) {
        archiveList.append(element("p", "empty-state", "No projects match your search. Try another term or filter."));
        return;
    }
    matches.forEach((project) => {
        const row = element("article", "archive-row");
        const number = String(projects.indexOf(project) + 1).padStart(2, "0");
        const info = element("div");
        info.append(element("h3", "", project.title), element("p", "", project.category));
        const button = element("button", "row-open", "↗");
        button.type = "button";
        button.setAttribute("aria-label", "View " + project.title + " details");
        button.addEventListener("click", () => openProject(project, button));
        row.append(element("span", "row-number", number), info,
            element("span", "row-stack", project.stack.slice(0, 3).join(" · ")), button);
        archiveList.append(row);
    });
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        renderArchive();
    });
});
search.addEventListener("input", renderArchive);
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
    if (lastTrigger && lastTrigger.isConnected) lastTrigger.focus();
});

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
function closeMenu() {
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menu.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
});
document.querySelector("#current-year").textContent = new Date().getFullYear();
renderFeatured();
renderArchive();
