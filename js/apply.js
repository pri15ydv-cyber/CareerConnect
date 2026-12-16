const applicationForm = document.getElementById("applicationForm");

const selectedJob = JSON.parse(
    localStorage.getItem("selectedApplicationJob")
) || {
    title: "Software Developer Intern",
    company: "ABC Technologies",
    location: "Noida",
    type: "Internship"
};

document.getElementById("applyHeading").textContent =
    "Apply for " + selectedJob.title;

applicationForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const application = {
        name: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        resume: document.getElementById("resume").files[0].name,
        coverMessage: document.getElementById("coverMessage").value,
        jobTitle: selectedJob.title,
        company: selectedJob.company,
        location: selectedJob.location,
        type: selectedJob.type,
        stipend: selectedJob.stipend || ""
    };

    const formData = new URLSearchParams(application);

    try {
        const response = await fetch("/apply", {
            method: "POST",
            body: formData
        });

        const result = await response.text();

        if (!response.ok) {
            alert("Error: " + result);
            return;
        }

        let applications = JSON.parse(
            localStorage.getItem("myApplications")
        ) || [];

        applications.push({
            ...application,
            status: "Applied"
        });

        localStorage.setItem(
            "myApplications",
            JSON.stringify(applications)
        );

        alert(result);

        window.location.href = "applications.html";

    } catch (error) {
        alert("Unable to submit application. Please try again.");
        console.log(error);
    }
});