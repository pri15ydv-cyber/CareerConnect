const jobDetails = document.getElementById("jobDetails");

const staticJobId = localStorage.getItem("selectedStaticJobId");
const selectedJobId = localStorage.getItem("selectedJobId");

const jobs = getSavedJobs();

function showDetails(title, company, location, type, stipend, duration, deadline, description) {
    jobDetails.innerHTML = "";

    const details = [
        ["Company:", company],
        ["Location:", location],
        ["Type:", type],
        ["Stipend:", stipend],
        ["Duration:", duration],
        ["Application Deadline:", deadline]
    ];

    const heading = document.createElement("h1");
    heading.textContent = title;
    jobDetails.appendChild(heading);

    details.forEach(function(item) {
        const p = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = item[0];
        p.append(strong, " " + item[1]);
        jobDetails.appendChild(p);
    });

    const descriptionHeading = document.createElement("h2");
    descriptionHeading.textContent = "Job Description";
    jobDetails.appendChild(descriptionHeading);

    const descriptionText = document.createElement("p");
    descriptionText.textContent = description;
    jobDetails.appendChild(descriptionText);
}

if (staticJobId === "software-job") {

    showDetails(
        "Software Developer Intern",
        "ABC Technologies",
        "Noida",
        "Internship",
        "₹15,000 per month",
        "3 Months",
        "30 September 2026",
        "This internship provides an opportunity to work on software development projects and gain practical industry experience."
    );

} else if (staticJobId === "web-job") {

    showDetails(
        "Web Development Intern",
        "XYZ Solutions",
        "Delhi",
        "Internship",
        "Not specified",
        "Not specified",
        "Not specified",
        "Web development internship opportunity to gain practical experience."
    );

} else {

    const selectedJob = jobs.find(function(job) {
        return job.id === selectedJobId;
    });

    if (selectedJob) {
        showDetails(
            selectedJob.title,
            selectedJob.company,
            selectedJob.location,
            selectedJob.type,
            selectedJob.stipend,
            selectedJob.duration,
            selectedJob.deadline,
            selectedJob.description
        );

    } else if (selectedJobId && selectedJobId.startsWith("db-")) {

        fetch("/view-jobs")
            .then(response => response.json())
            .then(databaseJobs => {

                const job = databaseJobs.find(function(item) {
                    return "db-" + item.id === selectedJobId;
                });

                if (job) {
                    showDetails(
                        job.job_title,
                        job.company,
                        job.location,
                        job.job_type,
                        job.stipend,
                        job.duration,
                        job.deadline,
                        job.description
                    );
                } else {
                    jobDetails.textContent = "Job details not found.";
                }
            })
            .catch(error => {
                jobDetails.textContent = "Unable to load job details.";
                console.log(error);
            });

    } else {
        jobDetails.textContent = "Job details not found.";
    }
}