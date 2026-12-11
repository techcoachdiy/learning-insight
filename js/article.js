// ==========================================
// Article Reader
// ==========================================

const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");

const language =
    localStorage.getItem("language") ||
    localStorage.getItem("lang") ||
    "en";

const titleElement = document.getElementById("article-title");
const metaElement = document.getElementById("article-meta");
const contentElement = document.getElementById("article-content");

if (!slug) {

    titleElement.textContent = "Article not found";

    contentElement.innerHTML =
        "<p>No article was specified.</p>";

} else {

    document.addEventListener("DOMContentLoaded", () => {

        loadArticle();

    });

}

async function loadArticle() {

    try {

        const response = await fetch("data/articles.json");

        const articles = await response.json();

        const article = articles.find(a => a.slug === slug);

        if (!article) {

            throw new Error("Article not found.");

        }

        // ------------------------------
        // Page title
        // ------------------------------
        const pageTitle =
            language === "zh"
                ? article.title_zh
                : article.title_en;

        titleElement.textContent = pageTitle;

        document.title =
            `${pageTitle} | Learning Insight`;


        // ------------------------------
        // Subject Names
        // ------------------------------

        const subjectNames = {

            en: {
                mathematics: "Mathematics",
                physics: "Physics",
                python: "Python",
                education: "Education"
            },

            zh: {
                mathematics: "數學",
                physics: "物理",
                python: "Python",
                education: "教育"
            }

        };
        const subject =
            subjectNames[language]?.[article.subject] ||
            article.subject;

        // ------------------------------
        // Metadata
        // ------------------------------

        const meta = [];

        if (subject) {
            meta.push(subject);
        }

        if (article.date) {
            meta.push(article.date);
        }

        metaElement.textContent = meta.join(" • ");
        
        // ------------------------------
        // Markdown
        // ------------------------------

        const markdownPath = `articles/${language}/${slug}.md`;

        const markdownResponse = await fetch(markdownPath);

        if (!markdownResponse.ok) {

            throw new Error("Markdown file missing.");

        }

        const markdown = await markdownResponse.text();

        contentElement.innerHTML =
            marked.parse(markdown);

    }

    catch (error) {

        console.error(error);

        titleElement.textContent =
            "Article unavailable";

        contentElement.innerHTML = `

            <p>

                Sorry, this article could not be loaded.

            </p>

        `;

    }

}