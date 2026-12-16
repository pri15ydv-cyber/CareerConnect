async function loadApplications() {
    const container = document.getElementById("applicationsContainer");

    try {
        const response = await fetch("/view-applications");
        const applications = await response.json();

        container.innerHTML = "";

        if (applications.length === 0) {
            container.innerHTML = "<p>No applications found.</p>";
            return;
        }

        applications.forEach(function(application) {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${application.job_title}</h3>
                <p><strong>Student:</strong> ${application.name}</p>
                <p><strong>Email:</strong> ${application.email}</p>
                <p><strong>Phone:</strong> ${application.phone}</p>
                <p><strong>Company:</strong> ${application.company}</p>
                <p><strong>Resume:</strong> ${application.resume || "Not provided"}</p>

                <label>Application Status:</label>

                <select id="status-${application.id}">
                    <option value="Applied">Applied</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Rejected">Rejected</option>
                </select>

                <button onclick="updateStatus(${application.id})">
                    Update Status
                </button>

                <p id="message-${application.id}"></p>
            `;

            container.appendChild(card);

            document.getElementById("status-" + application.id).value =
                application.status;
        });

    } catch (error) {
        container.innerHTML = "<p>Unable to load applications.</p>";
        console.log(error);
    }
}

async function updateStatus(applicationId) {
    const selectedStatus = document.getElementById(
        "status-" + applicationId
    ).value;

    const formData = new URLSearchParams();
    formData.append("id", applicationId);
    formData.append("status", selectedStatus);

    try {
        const response = await fetch("/update-application-status", {
            method: "POST",
            body: formData
        });

        const result = await response.text();

        document.getElementById(
            "message-" + applicationId
        ).textContent = result;

    } catch (error) {
        alert("Unable to update application status.");
        console.log(error);
    }
}

loadApplications();