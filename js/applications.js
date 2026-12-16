const savedApplications = document.getElementById("savedApplications");

// Load applications from SQLite database
async function loadApplications() {
    try {
        const response = await fetch("/view-applications");
        const data = await response.json();

        const applications = data.map(function(application) {
            return {
                id: application.id,
                jobTitle: application.job_title,
                company: application.company,
                location: application.location,
                type: application.job_type,
                status: application.status,
                name: application.name,
                email: application.email,
                phone: application.phone,
                resume: application.resume,
                coverMessage: application.cover_message,
                stipend: application.stipend
            };
        });

        localStorage.setItem("myApplications", JSON.stringify(applications));

        savedApplications.innerHTML = "";

        applications.forEach(function(application, index) {
            const card = document.createElement("div");
            card.className = "card";

            const heading = document.createElement("h2");
            heading.textContent = application.jobTitle;
            card.appendChild(heading);

            const details = [
                ["Company:", application.company],
                ["Location:", application.location],
                ["Type:", application.type],
                ["Status:", application.status],
                ["Applicant:", application.name],
                ["Email:", application.email]
            ];

            details.forEach(function(item) {
                const p = document.createElement("p");
                const strong = document.createElement("strong");

                strong.textContent = item[0];
                p.append(strong, " " + item[1]);
                card.appendChild(p);
            });

            const button = document.createElement("button");
            button.textContent = "View Details";

            button.addEventListener("click", function() {
                localStorage.setItem("selectedApplicationIndex", index);
                window.location.href = "application-details.html";
            });

            card.appendChild(button);
            savedApplications.appendChild(card);
        });

        if (applications.length === 0) {
            savedApplications.innerHTML = "<p>No applications found.</p>";
        }

    } catch (error) {
        console.log(error);
        savedApplications.innerHTML = "<p>Unable to load applications.</p>";
    }
}

loadApplications();