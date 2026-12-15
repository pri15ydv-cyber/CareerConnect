const applicationDetails = document.getElementById("applicationDetails");

const applications = JSON.parse(localStorage.getItem("myApplications")) || [];

const selectedIndex = localStorage.getItem("selectedApplicationIndex");

const application = applications[selectedIndex];

if (application) {

    applicationDetails.innerHTML = `
        <h2>${application.jobTitle}</h2>
        <p><strong>Applicant Name:</strong> ${application.name}</p>
        <p><strong>Email:</strong> ${application.email}</p>
        <p><strong>Phone:</strong> ${application.phone}</p>
        <p><strong>Resume:</strong> ${application.resume}</p>
        <p><strong>Company:</strong> ${application.company}</p>
        <p><strong>Location:</strong> ${application.location}</p>
        <p><strong>Type:</strong> ${application.type}</p>
        <p><strong>Status:</strong> ${application.status}</p>
        <p><strong>Cover Message:</strong> ${application.coverMessage}</p>

        <button onclick="window.location.href='applications.html'">
            Back to Applications
        </button>
    `;

} else {
    applicationDetails.textContent = "Application details not found.";
}