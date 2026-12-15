const jobForm = document.getElementById("jobForm");

jobForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const jobTitle = document.getElementById("jobTitle").value.trim();
    const company = document.getElementById("company").value.trim();
    const location = document.getElementById("location").value.trim();
    const jobType = document.getElementById("jobType").value;
    const stipend = document.getElementById("stipend").value.trim();
    const duration = document.getElementById("duration").value.trim();
    const deadline = document.getElementById("deadline").value;
    const description = document.getElementById("description").value.trim();

    if (
        !jobTitle || !company || !location ||
        !stipend || !duration || !deadline || !description
    ) {
        alert("Please fill in all required fields.");
        return;
    }

    const jobs = getSavedJobs();

    const newJob = {
        id: "job-" + Date.now(),
        title: jobTitle,
        company: company,
        location: location,
        type: jobType,
        stipend: stipend,
        duration: duration,
        deadline: deadline,
        description: description
    };

    jobs.push(newJob);

    saveJobs(jobs);
    
    displayAdminJobs();

    alert("Job added successfully!");

    jobForm.reset();
});
function displayAdminJobs() {
    const jobs = getSavedJobs();
    const adminJobsList = document.getElementById("adminJobsList");

    adminJobsList.innerHTML = "";

    if (jobs.length === 0) {
        adminJobsList.innerHTML = "<p>No jobs available.</p>";
        return;
    }

    jobs.forEach(function(job) {
        adminJobsList.innerHTML += `
            <div class="card">
                <h3>${job.title}</h3>
                <p>${job.company}</p>
                <p>${job.location}</p>
                <p>${job.type}</p>
            </div>
        `;
    });
}

displayAdminJobs();