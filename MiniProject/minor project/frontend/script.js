const schools = [
    {
        name: "B.S. Convent School",
        location: "Bhopal, Madhya Pradesh",
        type: "Private School",
        rating: "4.2"
    },
    {
        name: "People's Public School",
        location: "Bhopal, Madhya Pradesh",
        type: "Private School",
        rating: "4.4"
    },
    {
        name: "City Public School",
        location: "Bhopal, Madhya Pradesh",
        type: "Private School",
        rating: "4.0"
    },
    {
        name: "Government Excellence School",
        location: "Bhopal, Madhya Pradesh",
        type: "Government School",
        rating: "4.1"
    }
];

const colleges = [
    {
        name: "IIT Indore",
        location: "Indore, Madhya Pradesh",
        category: "Engineering",
        ranking: "Check latest NIRF ranking"
    },
    {
        name: "MANIT Bhopal",
        location: "Bhopal, Madhya Pradesh",
        category: "Engineering",
        ranking: "Check latest NIRF ranking"
    },
    {
        name: "IIIT Bhopal",
        location: "Bhopal, Madhya Pradesh",
        category: "Engineering",
        ranking: "Check latest NIRF ranking"
    }
];

let inspections = JSON.parse(localStorage.getItem("sfht_inspections")) || [];
let feedbacks = JSON.parse(localStorage.getItem("sfht_feedback")) || [];

// Dashboard date
document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// School search
function searchSchools() {
    const search = document.getElementById("schoolSearch").value.toLowerCase().trim();
    const results = document.getElementById("schoolResults");

    const filtered = schools.filter(school =>
        school.name.toLowerCase().includes(search)
    );

    if (!filtered.length) {
        results.innerHTML = `<div class="col-12"><p class="text-danger">No matching school found.</p></div>`;
        return;
    }

    results.innerHTML = filtered.map((school, index) => `
        <div class="col-md-6">
            <div class="school-card">
                <h6>${school.name}</h6>
                <p><i class="bi bi-geo-alt"></i> ${school.location}</p>
                <p>${school.type}</p>
                <div class="rating">
                    <i class="bi bi-star-fill"></i> ${school.rating}
                    <small class="text-muted">Demo rating</small>
                </div>
                <button class="btn btn-sm btn-primary mt-3"
                    onclick="selectSchool(${schools.indexOf(school)})">
                    Select School
                </button>
            </div>
        </div>
    `).join("");
}

document.getElementById("schoolSearch").addEventListener("input", searchSchools);

function selectSchool(index) {
    document.getElementById("inspectionSchool").value = schools[index].name;
    location.hash = "inspections";
    showToast("School selected successfully");
}

// College search
function searchColleges() {
    const search = document.getElementById("collegeSearch").value.toLowerCase().trim();
    const results = document.getElementById("collegeResults");

    const filtered = colleges.filter(college =>
        college.name.toLowerCase().includes(search)
    );

    if (!filtered.length) {
        results.innerHTML = `<div class="col-12"><p class="text-danger">No college found.</p></div>`;
        return;
    }

    results.innerHTML = filtered.map(college => `
        <div class="col-md-6">
            <div class="school-card">
                <h6>${college.name}</h6>
                <p><i class="bi bi-geo-alt"></i> ${college.location}</p>
                <p>${college.category}</p>
                <span class="status-badge status-average">${college.ranking}</span>
            </div>
        </div>
    `).join("");
}

// Save inspection records in browser storage
document.getElementById("inspectionForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const inspection = {
        id: Date.now(),
        school: document.getElementById("inspectionSchool").value.trim(),
        date: document.getElementById("inspectionDate").value,
        inspector: document.getElementById("inspectorName").value.trim(),
        facility: document.getElementById("facilityName").value,
        condition: document.getElementById("facilityCondition").value,
        notes: document.getElementById("inspectionNotes").value.trim()
    };

    inspections.push(inspection);
    localStorage.setItem("sfht_inspections", JSON.stringify(inspections));

    this.reset();
    showToast("Inspection submitted successfully");
    updateDashboard();
});

// Display inspection history
function displayInspections() {
    const history = document.getElementById("inspectionHistory");
    const recent = document.getElementById("recentInspections");

    if (inspections.length === 0) {
        history.innerHTML = `<tr><td colspan="6" class="text-center py-4">No inspection history found.</td></tr>`;
        recent.innerHTML = `<tr><td colspan="4" class="text-center py-4">No inspections recorded yet.</td></tr>`;
        return;
    }

    const sorted = [...inspections].reverse();

    history.innerHTML = sorted.map(item => `
        <tr>
            <td>${escapeHTML(item.school)}</td>
            <td>${escapeHTML(item.facility)}</td>
            <td>${escapeHTML(item.inspector)}</td>
            <td>${formatDate(item.date)}</td>
            <td>${getStatusBadge(item.condition)}</td>
            <td>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteInspection(${item.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join("");

    recent.innerHTML = sorted.slice(0, 5).map(item => `
        <tr>
            <td>${escapeHTML(item.school)}</td>
            <td>${escapeHTML(item.facility)}</td>
            <td>${formatDate(item.date)}</td>
            <td>${getStatusBadge(item.condition)}</td>
        </tr>
    `).join("");
}

function getStatusBadge(condition) {
    const classes = {
        Good: "status-good",
        Average: "status-average",
        Poor: "status-poor"
    };

    return `<span class="status-badge ${classes[condition] || ""}">${escapeHTML(condition)}</span>`;
}

function formatDate(date) {
    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString("en-IN");
}

// Update dashboard statistics
function updateDashboard() {
    document.getElementById("totalInspections").textContent = inspections.length;

    document.getElementById("goodFacilities").textContent =
        inspections.filter(item => item.condition === "Good").length;

    document.getElementById("poorFacilities").textContent =
        inspections.filter(item => item.condition !== "Good").length;

    displayInspections();
}

function deleteInspection(id) {
    if (!confirm("Are you sure you want to delete this inspection?")) return;

    inspections = inspections.filter(item => item.id !== id);
    localStorage.setItem("sfht_inspections", JSON.stringify(inspections));

    updateDashboard();
    showToast("Inspection deleted");
}

// Feedback form
document.getElementById("feedbackForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const feedback = {
        name: document.getElementById("feedbackName").value.trim(),
        category: document.getElementById("feedbackCategory").value,
        message: document.getElementById("feedbackMessage").value.trim(),
        date: new Date().toISOString()
    };

    feedbacks.push(feedback);
    localStorage.setItem("sfht_feedback", JSON.stringify(feedbacks));

    this.reset();
    showToast("Thank you for your feedback!");
});

// Demo login and signup
let authMode = "login";

function setAuthMode(mode) {
    authMode = mode;
    updateAuthModal();
}

function switchAuthMode() {
    authMode = authMode === "login" ? "signup" : "login";
    updateAuthModal();
}

function updateAuthModal() {
    const isSignup = authMode === "signup";

    document.getElementById("authTitle").textContent =
        isSignup ? "Create Account" : "Welcome Back";

    document.getElementById("authSubmit").textContent =
        isSignup ? "Create Account" : "Log In";

    document.getElementById("authNameField").style.display =
        isSignup ? "block" : "none";

    document.getElementById("authName").required = isSignup;

    document.getElementById("authSwitchText").textContent =
        isSignup ? "Already have an account?" : "Don't have an account?";

    document.getElementById("authSwitch").textContent =
        isSignup ? "Log In" : "Sign Up";
}

document.getElementById("authForm").addEventListener("submit", function(event) {
    event.preventDefault();

    showToast("Demo only: real authentication is not connected.");

    this.reset();

    const modal = bootstrap.Modal.getInstance(document.getElementById("authModal"));
    modal.hide();
});

function googleLogin() {
    showToast("Google authentication requires Google Identity Services setup.");
}

// Mobile sidebar
function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("show");
}

document.querySelectorAll(".sidebar-nav .nav-link").forEach(link => {
    link.addEventListener("click", function() {
        document.querySelectorAll(".sidebar-nav .nav-link").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        document.getElementById("sidebar").classList.remove("show");
    });
});

// Toast notification
function showToast(message) {
    document.getElementById("toastMessage").textContent = message;

    const toast = new bootstrap.Toast(document.getElementById("liveToast"));
    toast.show();
}

// Escape user-entered text before inserting it into HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

updateDashboard();