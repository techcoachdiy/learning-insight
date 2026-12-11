/*
    Learning Insight
    assessment.js

    Load and display diagnostic assessments
*/

let allAssessments = [];

// ==========================================
// Load Assessment Data
// ==========================================

async function loadAssessments(){

    try{

        const response =
            await fetch("data/assessment.json");

        allAssessments =
            await response.json();

        displayAssessments(allAssessments);

    }
    catch(error){

        console.error(
            "Unable to load assessments:",
            error
        );

    }

}

// ==========================================
// Display Assessments
// ==========================================

function displayAssessments(assessments){

    const lang =
        (typeof currentLanguage !== "undefined" ? currentLanguage : null)
        || localStorage.getItem("language")
        || "en";

    const containers = {
        mathematics: document.getElementById("mathAssessments"),
        physics: document.getElementById("physicsAssessments"),
        python: document.getElementById("pythonAssessments")
    };

    Object.values(containers).forEach(container => {
        if(container){
            container.innerHTML = "";
        }
    });

    assessments.forEach(assessment => {

        const container = containers[assessment.subject];

        // Stop if section does not exist

        if(!container){

            return;

        }

        // Language selection

        const topic =
            lang === "zh"
            ? (assessment.topic_zh || assessment.topic_en)
            : assessment.topic_en;

        const description =
            lang === "zh"
            ? (assessment.description_zh || assessment.description_en)
            : assessment.description_en;

        // Create card

        const card = document.createElement(
            "article"
        );

        card.className = "card";

        card.innerHTML = `

            <h3>
                ${topic}
            </h3>

            <p>
                ${description}
            </p>

            <a href="${assessment.url}"
               class="btn btn-primary"
               target="_blank">

                ${
                    lang === "zh"
                    ? "開始評量"
                    : "Start Assessment"
                }

            </a>

        `;

        container.appendChild(card);

    });

}

// ==========================================
// Initialize & Re-render on Language Change
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    loadAssessments
);

window.addEventListener(
    "languageChanged",
    () => {
        if(allAssessments.length > 0){
            displayAssessments(allAssessments);
        }
    }
);