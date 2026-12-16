const jobContainer = document.querySelector(".job-card-container");
const searchInput = document.getElementById("jobSearch");
const jobFilter = document.getElementById("jobFilter");
function openApplicationForm(job) {
    localStorage.setItem("selectedApplicationJob", JSON.stringify(job));
    window.location.href = "apply.html";
}
function addToSavedJobs(job) {
    let savedJobs = JSON.parse(localStorage.getItem("careerConnectSavedJobs")) || [];

    const alreadySaved = savedJobs.some(function(savedJob) {
        return savedJob.title === job.title &&
               savedJob.company === job.company;
    });

    if (alreadySaved) {
        alert("This job is already saved!");
        return;
    }

    savedJobs.push(job);

    localStorage.setItem("careerConnectSavedJobs", JSON.stringify(savedJobs));

    alert("Job saved successfully!");
}

async function displayJobs() {
    let savedJobs = getSavedJobs();

    try {
        const response = await fetch("/view-jobs");
        const databaseJobs = await response.json();

        const formattedJobs = databaseJobs.map(function(job) {
            return {
                id: "db-" + job.id,
                title: job.job_title,
                company: job.company,
                location: job.location,
                type: job.job_type,
                stipend: job.stipend,
                duration: job.duration,
                deadline: job.deadline,
                description: job.description
            };
        });

        savedJobs = [...formattedJobs, ...savedJobs];

    } catch (error) {
        console.log("Could not load database jobs:", error);
    }

    // Remove only dynamically generated cards
    document.querySelectorAll(".dynamic-job-card").forEach(function(card) {
        card.remove();
    });

    savedJobs.forEach(function(job) {
        const card = document.createElement("div");
        card.className = "job-card dynamic-job-card";
        card.dataset.type = job.type.toLowerCase();

        const title = document.createElement("h2");
        title.textContent = job.title;
        card.appendChild(title);

        addJobDetail(card, "Company:", job.company);
        addJobDetail(card, "Location:", job.location);
        addJobDetail(card, "Type:", job.type);
        addJobDetail(card, "Stipend:", job.stipend);

        const applyButton = document.createElement("button");
        applyButton.className = "apply-job-btn";
        applyButton.textContent = "Apply Now";
        applyButton.addEventListener("click", function() {
    openApplicationForm({
        title: job.title,
        company: job.company,
        location: job.location,
        type: job.type,
        stipend: job.stipend
    });
});
        card.appendChild(applyButton);

        const detailsButton = document.createElement("button");
        detailsButton.className = "view-details-btn";
        detailsButton.textContent = "View Details";
        detailsButton.addEventListener("click", function() {
        localStorage.removeItem("selectedStaticJobId");
        localStorage.setItem("selectedJobId", job.id);
        window.location.href = "job-details.html";
        });
        card.appendChild(detailsButton);

        const saveButton = document.createElement("button");
        saveButton.className = "save-job-btn";
        saveButton.textContent = "❤️ Save Job";
        saveButton.addEventListener("click", function() {
            saveButton.textContent = "💚 Saved";
        });
        card.appendChild(saveButton);

        jobContainer.appendChild(card);
    });

    applySearchAndFilter();
}

function addJobDetail(card, label, value) {
    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = label;
    paragraph.append(strong, " " + value);
    card.appendChild(paragraph);
}

// Search and filter existing and newly added jobs
function applySearchAndFilter() {
    const searchText = searchInput.value.toLowerCase();
    const selectedType = jobFilter.value;

    const allCards = document.querySelectorAll(".job-card");

    allCards.forEach(function(card) {
        const jobText = card.textContent.toLowerCase();

        const matchesSearch = jobText.includes(searchText);
        const matchesType =
            selectedType === "all" ||
            card.dataset.type === selectedType;

        card.style.display =
            matchesSearch && matchesType ? "block" : "none";
    });
}

searchInput.addEventListener("input", applySearchAndFilter);
jobFilter.addEventListener("change", applySearchAndFilter);

// Existing static job buttons
function setupExistingButtons() {
    document.querySelectorAll(".job-card:not(.dynamic-job-card)").forEach(function(card) {

        const applyButton = card.querySelector(".apply-job-btn");
        const saveButton = card.querySelector(".save-job-btn");
        const detailsButton = card.querySelector(".view-details-btn");

        if (applyButton) {
            applyButton.addEventListener("click", function() {
    const title = card.querySelector("h2").textContent;
    const details = card.querySelectorAll("p");

    const job = {
        title: title,
        company: details[0].innerText.replace("Company:", "").trim(),
        location: details[1].innerText.replace("Location:", "").trim(),
        type: details[2].innerText.replace("Type:", "").trim()
    };

    openApplicationForm(job);
});
        }

        if (saveButton) {
    saveButton.addEventListener("click", function() {

        const details = card.querySelectorAll("p");

        const job = {
            id: card.id,
            title: card.querySelector("h2").textContent,
            company: details[0].innerText.replace("Company:", "").trim(),
            location: details[1].innerText.replace("Location:", "").trim(),
            type: details[2].innerText.replace("Type:", "").trim()
        };

        addToSavedJobs(job);
        saveButton.textContent = "💚 Saved";
    });
}

        if (detailsButton) {
            detailsButton.addEventListener("click", function() {
                localStorage.removeItem("selectedJobId");
                localStorage.setItem("selectedStaticJobId", card.id);
                window.location.href = "job-details.html";
            });
        }
    });
}
console.log("CareerConnect jobs.js loaded");
console.log("Static job cards:", document.querySelectorAll(".job-card:not(.dynamic-job-card)").length);
console.log("View buttons:", document.querySelectorAll(".job-card:not(.dynamic-job-card) .view-details-btn").length);
setupExistingButtons();
displayJobs();
