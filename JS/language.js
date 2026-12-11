/*
    Learning Insight
    language.js

    Language switching system
*/

let currentLanguage = localStorage.getItem("language") || "en";
let currentTranslations = {};

// ==========================================
// Load Language File
// ==========================================

async function loadLanguage(language){

    const response =
        await fetch(`data/${language}.json`);

    const translations =
        await response.json();

    currentLanguage = language;
    currentTranslations = translations;

    applyTranslations(translations);
    updatePageMetadata(translations);

    localStorage.setItem(
        "language",
        language
    );

    updateLanguageButton();

    if(typeof updateThemeButton === "function"){
        const savedTheme = localStorage.getItem("theme") || "light";
        updateThemeButton(savedTheme);
    }

    window.dispatchEvent(
        new CustomEvent("languageChanged", {
            detail: {
                language: currentLanguage,
                translations: currentTranslations
            }
        })
    );

}

// ==========================================
// Update Language Button
// ==========================================

function updateLanguageButton(){

    const button =
        document.getElementById("languageBtn");

    if(!button) return;

    if(currentLanguage === "en"){

        button.textContent = "中文";

    }
    else{

        button.textContent = "EN";

    }

}

// ==========================================
// Apply Translation
// ==========================================

function applyTranslations(translations){

    const elements =
        document.querySelectorAll("[data-i18n]");

    elements.forEach(element => {

        const key = element.dataset.i18n;

        if(translations[key] !== undefined){

            element.innerHTML = translations[key];

        }

    });

}

// ==========================================
// Initialize Language
// ==========================================

async function initializeLanguage(){

    const savedLanguage =
        localStorage.getItem("language")
        || "en";

    await loadLanguage(savedLanguage);

}

// ==========================================
// Toggle Language
// ==========================================

async function toggleLanguage(){

    const newLanguage =
        currentLanguage === "en"
        ? "zh"
        : "en";

    await loadLanguage(newLanguage);

    if(new URLSearchParams(window.location.search).has("slug")){

        location.reload();

    }

}

// ==========================================
// Update Page Metadata
// ==========================================

function updatePageMetadata(translations){

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            || "index.html";

    const pageName =
        currentPage.replace(".html", "") || "index";

    const isSingleArticleReader =
        new URLSearchParams(window.location.search).has("slug");

    if(!isSingleArticleReader){

        const pageTitle =
            translations[`title_${pageName}`]
            || translations.title;

        if(pageTitle){

            document.title = pageTitle;

        }

    }

    const pageDescription =
        translations[`meta_description_${pageName}`]
        || translations.meta_description
        || translations.description;

    if(pageDescription){

        const metaDescription =
            document.querySelector(
                'meta[name="description"]'
            );

        if(metaDescription){

            metaDescription.setAttribute(
                "content",
                pageDescription
            );

        }

    }

    document.documentElement.lang =
        currentLanguage === "zh" ? "zh-Hant" : "en";

}