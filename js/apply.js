const applicationForm = document.getElementById("applicationForm");

applicationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const application = {
        name: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        resume: document.getElementById("resume").files[0].name,
        coverMessage: document.getElementById("coverMessage").value,
        jobTitle: "Software Developer Intern",
        company: "ABC Technologies",
        location: "Noida",
        type: "Internship",
        status: "Applied"
    };

    let applications = JSON.parse(localStorage.getItem("myApplications")) || [];

    applications.push(application);

    localStorage.setItem("myApplications", JSON.stringify(applications));

    alert("Application submitted successfully!");

    window.location.href = "applications.html";
});