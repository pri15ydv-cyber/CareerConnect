console.log("CareerConnect Dashboard JavaScript is working!");

// Explore Jobs button
const exploreJobsBtn = document.getElementById("exploreJobsBtn");

exploreJobsBtn.addEventListener("click", function() {
    alert("Opening Jobs & Internships...");
    window.location.href = "jobs.html";
});

// Load Recent Applications from Database
async function loadRecentApplications() {
    const container = document.getElementById("recentApplications");

    try {
        const response = await fetch("/view-applications");
        const applications = await response.json();

        container.innerHTML = "";

        if (applications.length === 0) {
            container.innerHTML = "<p>No applications found.</p>";
            return;
        }

        applications.slice(-2).reverse().forEach(function(application) {
            const card = document.createElement("div");
            card.className = "card";

            const title = document.createElement("h3");
            title.textContent = application.job_title;

            const company = document.createElement("p");
            company.textContent = "Company: " + application.company;

            const status = document.createElement("p");
            status.textContent = "Status: " + application.status;

            card.appendChild(title);
            card.appendChild(company);
            card.appendChild(status);

            container.appendChild(card);
        });

    } catch (error) {
        container.innerHTML = "<p>Unable to load applications.</p>";
        console.log(error);
    }
}

loadRecentApplications();
