const SAVED_JOBS_KEY = "careerConnectSavedJobs";

function displaySavedJobs() {
    const container = document.querySelector(".cards");

    const savedJobs = JSON.parse(localStorage.getItem(SAVED_JOBS_KEY)) || [];

    container.innerHTML = "";

    if (savedJobs.length === 0) {
        container.innerHTML = "<p>No saved jobs found.</p>";
        return;
    }

    savedJobs.forEach(function(job, index) {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h2>${job.title}</h2>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Location:</strong> ${job.location}</p>
            <p><strong>Type:</strong> ${job.type}</p>
            <button class="remove-job-btn">Remove from Saved</button>
            <button class="details-job-btn">View Details</button>
            <button class="apply-job-btn">Apply Now</button>
        `;

        card.querySelector(".remove-job-btn").addEventListener("click", function() {
            removeSavedJob(index);
        });

        card.querySelector(".details-job-btn").addEventListener("click", function() {
            if (job.id && job.id.startsWith("db-")) {
                localStorage.removeItem("selectedStaticJobId");
                localStorage.setItem("selectedJobId", job.id);
            } else if (job.id) {
                localStorage.removeItem("selectedJobId");
                localStorage.setItem("selectedStaticJobId", job.id);
            }

            window.location.href = "job-details.html";
        });

        card.querySelector(".apply-job-btn").addEventListener("click", function() {
            localStorage.setItem("selectedApplicationJob", JSON.stringify(job));
            window.location.href = "apply.html";
        });

        container.appendChild(card);
    });
}

function removeSavedJob(index) {
    const savedJobs = JSON.parse(localStorage.getItem(SAVED_JOBS_KEY)) || [];

    savedJobs.splice(index, 1);

    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(savedJobs));

    displaySavedJobs();
}

displaySavedJobs();