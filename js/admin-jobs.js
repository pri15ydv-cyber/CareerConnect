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