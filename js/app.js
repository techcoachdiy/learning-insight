/*
    Learning Insight
    app.js

    Global website functions
*/

// ==========================================
// Load Shared Components
// ==========================================

async function loadComponent(id, file){

    const element = document.getElementById(id);

    if(element){

        const response = await fetch(file);

        const content = await response.text();

        element.innerHTML = content;

    }

}

// ==========================================
// Update Footer Year Automatically
// ==========================================

function updateYear(){

    const yearElement = document.getElementById("year");

    if(yearElement){

        yearElement.textContent =
            new Date().getFullYear();

    }

}

// ==========================================
// Smooth Scrolling
// ==========================================

function enableSmoothScroll(){

    document.documentElement.style.scrollBehavior = "smooth";

}

// ==========================================
// Theme
// ==========================================

function applyTheme(theme){

    document.body.classList.toggle(
        "dark",
        theme === "dark"
    );

    localStorage.setItem(
        "theme",
        theme
    );

    updateThemeButton(theme);

}

// ==========================================
// Update Theme Button Icon
// ==========================================

function updateThemeButton(theme){

    const themeBtn =
        document.getElementById("themeBtn");

    if(themeBtn){

        if(theme === "dark"){

            themeBtn.textContent = "☀️";

            themeBtn.setAttribute(
                "aria-label",
                (typeof currentTranslations !== "undefined" && currentTranslations.theme_light)
                    ? currentTranslations.theme_light
                    : "Switch to Light Mode"
            );

        }
        else{

            themeBtn.textContent = "🌙";

            themeBtn.setAttribute(
                "aria-label",
                (typeof currentTranslations !== "undefined" && currentTranslations.theme_dark)
                    ? currentTranslations.theme_dark
                    : "Switch to Dark Mode"
            );

        }

    }

}

function toggleTheme(){

    const isDark =
        document.body.classList.contains("dark");

    applyTheme(
        isDark ? "light" : "dark"
    );

}

function initializeTheme(){

    const savedTheme =
        localStorage.getItem("theme") || "light";

    applyTheme(savedTheme);

}

// ==========================================
// Highlight Current Page
// ==========================================

function highlightCurrentPage(){

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            || "index.html";

    const pageName =
        currentPage.replace(".html", "");

    const links =
        document.querySelectorAll("nav a");

    links.forEach(link => {

        if(link.dataset.page === pageName){

            link.classList.add("active");

        }

    });

}

// ==========================================
// Initialize Website
// ==========================================

async function init(){

    await loadComponent(
        "header",
        "components/header.html"
    );

    await loadComponent(
        "footer",
        "components/footer.html"
    );

    await initializeLanguage();

    const languageBtn =
        document.getElementById("languageBtn");

    if(languageBtn){

        languageBtn.addEventListener(
            "click",
            toggleLanguage
        );

    }

    initializeTheme();

    const themeBtn =
        document.getElementById("themeBtn");

    if(themeBtn){

        themeBtn.addEventListener(
            "click",
            toggleTheme
        );

    }

    highlightCurrentPage();

    updateYear();

    enableSmoothScroll();

}

// Run when page loads

document.addEventListener(
    "DOMContentLoaded",
    init
);