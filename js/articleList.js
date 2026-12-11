/*
    Learning Insight
    articleList.js

    Load and display article cards
*/

// ==========================================
// Current Articles
// ==========================================

let allArticles = [];
let currentCategory = "all";

// ==========================================
// Load Articles
// ==========================================

async function loadArticles(){

    try{

        const response =
            await fetch("data/articles.json");

        allArticles =
            await response.json();

        renderFilteredArticles();

    }

    catch(error){

        console.error(
            "Unable to load articles:",
            error
        );

    }

}

// ==========================================
// Render Articles for Active Filter
// ==========================================

function renderFilteredArticles(){

    if(currentCategory === "all"){
        displayArticles(allArticles);
        return;
    }

    const filtered =
        allArticles.filter(article => article.subject === currentCategory);

    displayArticles(filtered);

}

// ==========================================
// Display Articles
// ==========================================

function displayArticles(articles){

    const container =
        document.getElementById("articleCards");

    if(!container){

        return;

    }

    const lang =
        (typeof currentLanguage !== "undefined" ? currentLanguage : null)
        || localStorage.getItem("language")
        || "en";

    container.innerHTML = "";

    articles.forEach(article =>{

        const title =
            lang === "zh"
            ? (article.title_zh || article.title_en)
            : article.title_en;

        const summary =
            lang === "zh"
            ? (article.summary_zh || article.summary_en)
            : article.summary_en;

        // Category badge

        let category;

        if(lang === "zh"){

            switch(article.subject){

                case "education":
                    category = "教育";
                    break;

                case "mathematics":
                    category = "數學";
                    break;

                case "physics":
                    category = "物理";
                    break;

                case "python":
                    category = "Python";
                    break;

                default:
                    category = article.subject;

            }

        }

        else{

            switch(article.subject){

                case "education":
                    category = "Education";
                    break;

                case "mathematics":
                    category = "Mathematics";
                    break;

                case "physics":
                    category = "Physics";
                    break;

                case "python":
                    category = "Python";
                    break;

                default:
                    category = article.subject;

            }

        }

        const readMore =
            lang === "zh"
            ? "閱讀文章 →"
            : "Read Article →";

        const card =
            document.createElement("article");

        card.className = "card";

        card.dataset.subject =
            article.subject;

        card.innerHTML = `

            <span class="category">

                ${category}

            </span>

            <h3>

                ${title}

            </h3>

            <p>

                ${summary}

            </p>

            <a
                href="article.html?slug=${article.slug}"
                class="read-more">

                ${readMore}

            </a>

        `;

        container.appendChild(card);

    });

}

// ==========================================
// Category Filters
// ==========================================

function initializeFilters(){

    const buttons =
        document.querySelectorAll(".filter");

    buttons.forEach(button =>{

        button.addEventListener("click", () =>{

            buttons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            currentCategory =
                button.dataset.subject || "all";

            renderFilteredArticles();

        });

    });

}

// ==========================================
// Initialize & Re-render on Language Change
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    () =>{

        if(new URLSearchParams(window.location.search).has("slug")){
            return;
        }

        initializeFilters();

        loadArticles();

    }
);

window.addEventListener(
    "languageChanged",
    () =>{
        if(new URLSearchParams(window.location.search).has("slug")){
            return;
        }

        if(allArticles.length > 0){
            renderFilteredArticles();
        }
    }
);