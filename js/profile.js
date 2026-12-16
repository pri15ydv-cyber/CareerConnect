const profileForm = document.getElementById("profileForm");

// Load saved profile
const savedProfile = JSON.parse(localStorage.getItem("careerConnectProfile"));

if (savedProfile) {
    document.getElementById("fullName").value = savedProfile.fullName;
    document.getElementById("email").value = savedProfile.email;
    document.getElementById("phone").value = savedProfile.phone;
    document.getElementById("college").value = savedProfile.college;
    document.getElementById("course").value = savedProfile.course;
    document.getElementById("skills").value = savedProfile.skills;
}

// Save profile
profileForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const profile = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        college: document.getElementById("college").value,
        course: document.getElementById("course").value,
        skills: document.getElementById("skills").value
    };

    localStorage.setItem("careerConnectProfile", JSON.stringify(profile));

    alert("Profile saved successfully!");
});