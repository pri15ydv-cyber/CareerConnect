const savedApplications = document.getElementById("savedApplications");

const applications = JSON.parse(localStorage.getItem("myApplications")) || [];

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