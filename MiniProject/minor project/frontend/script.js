const STORAGE = {
    schools: "sfht_schools",
    colleges: "sfht_colleges",
    inspections: "sfht_inspections",
    feedback: "sfht_feedback"
};

const defaultSchools = [
    {
        id: "school1",
        name: "B.S. Convent School",
        location: "Bhopal",
        type: "Private",
        password: "school123",
        details: "Private educational institution."
    },
    {
        id: "school2",
        name: "People's Public School",
        location: "Bhopal",
        type: "Public",
        password: "school123",
        details: "Educational institution in Bhopal."
    },
    {
        id: "school3",
        name: "City Public School",
        location: "Bhopal",
        type: "Private",
        password: "school123",
        details: "School providing quality education."
    }
];

const defaultColleges = [
    {
        id: "college1",
        name: "IIT Indore",
        location: "Indore",
        category: "Government",
        password: "college123",
        score: 95,
        latitude: null,
        longitude: null,
        details: "Indian Institute of Technology Indore."
    },
    {
        id: "college2",
        name: "MANIT Bhopal",
        location: "Bhopal",
        category: "Government",
        password: "college123",
        score: 85,
        latitude: null,
        longitude: null,
        details: "Maulana Azad National Institute of Technology."
    },
    {
        id: "college3",
        name: "IIIT Bhopal",
        location: "Bhopal",
        category: "Government",
        password: "college123",
        score: 75,
        latitude: null,
        longitude: null,
        details: "Indian Institute of Information Technology Bhopal."
    }
];

function getData(key, fallback = []) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

let schools = getData(STORAGE.schools, defaultSchools);
let colleges = getData(STORAGE.colleges, defaultColleges);
let inspections = getData(STORAGE.inspections);
let feedback = getData(STORAGE.feedback);

if (!localStorage.getItem(STORAGE.schools)) {
    saveData(STORAGE.schools, schools);
}

if (!localStorage.getItem(STORAGE.colleges)) {
    saveData(STORAGE.colleges, colleges);
}

let collegeMap = null;
let collegeMarker = null;

const defaultMapLocation = [23.2599, 77.4126];

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function showToast(message) {
    document.getElementById("toastMessage").textContent = message;

    const toast = new bootstrap.Toast(document.getElementById("appToast"));
    toast.show();
}

function getAllInstitutions() {
    return [
        ...schools.map(item => ({
            ...item,
            institutionType: "school"
        })),
        ...colleges.map(item => ({
            ...item,
            institutionType: "college"
        }))
    ];
}

// NAVIGATION

function showPage(pageId) {

    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.remove("active");
    });

    document.querySelectorAll(".sidebar .nav-link").forEach(link => {
        link.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    const activeLink = document.querySelector(`[data-page="${pageId}"]`);

    if (activeLink) {
        activeLink.classList.add("active");
    }

    document.getElementById("sidebar").classList.remove("show");

    if (pageId === "colleges" && collegeMap) {
        setTimeout(() => collegeMap.invalidateSize(), 150);
    }
}

document.querySelectorAll("[data-page]").forEach(link => {

    link.addEventListener("click", function(event) {
        event.preventDefault();
        showPage(this.dataset.page);
    });

});

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("show");
});

// COLLEGE MAP

function initializeCollegeMap() {

    if (collegeMap) {
        setTimeout(() => collegeMap.invalidateSize(), 100);
        return;
    }

    const mapElement = document.getElementById("collegeMap");

    if (!mapElement || typeof L === "undefined") {
        return;
    }

    collegeMap = L.map("collegeMap").setView(defaultMapLocation, 12);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(collegeMap);

    collegeMap.on("click", function(event) {
        setCollegeLocation(event.latlng.lat, event.latlng.lng);
    });

    setTimeout(() => collegeMap.invalidateSize(), 100);
}

function setCollegeLocation(latitude, longitude) {

    document.getElementById("collegeLatitude").value = latitude;
    document.getElementById("collegeLongitude").value = longitude;

    document.getElementById("collegeLocationStatus").textContent =
        `Selected Location: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;

    if (collegeMarker) {
        collegeMarker.setLatLng([latitude, longitude]);
    } else {
        collegeMarker = L.marker([latitude, longitude]).addTo(collegeMap);
    }

    collegeMap.setView([latitude, longitude], 16);
}

document.getElementById("addCollegeForm").addEventListener("shown.bs.collapse", () => {
    initializeCollegeMap();
});

document.getElementById("getCollegeLocation").addEventListener("click", function() {

    if (!navigator.geolocation) {
        showToast("Geolocation is not supported by this browser.");
        return;
    }

    initializeCollegeMap();

    document.getElementById("collegeLocationStatus").textContent =
        "Getting your current location...";

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            setCollegeLocation(latitude, longitude);

            showToast("Current location selected.");

        },

        function(error) {

            let message = "Unable to get location.";

            if (error.code === 1) {
                message = "Location permission denied. Allow location access in browser settings.";
            } else if (error.code === 2) {
                message = "Your location is currently unavailable.";
            } else if (error.code === 3) {
                message = "Location request timed out. Try again.";
            }

            document.getElementById("collegeLocationStatus").textContent = message;
            showToast(message);

        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }

    );

});

document.getElementById("clearCollegeLocation").addEventListener("click", function() {

    document.getElementById("collegeLatitude").value = "";
    document.getElementById("collegeLongitude").value = "";

    document.getElementById("collegeLocationStatus").textContent =
        "No location selected.";

    if (collegeMarker) {
        collegeMap.removeLayer(collegeMarker);
        collegeMarker = null;
    }

    if (collegeMap) {
        collegeMap.setView(defaultMapLocation, 12);
    }

});

// DASHBOARD

function updateDashboard() {

    document.getElementById("totalSchools").textContent = schools.length;
    document.getElementById("totalColleges").textContent = colleges.length;
    document.getElementById("totalInspections").textContent = inspections.length;
    document.getElementById("totalFeedback").textContent = feedback.length;

    const recent = inspections.slice(-5).reverse();

    document.getElementById("recentInspections").innerHTML =
        recent.length ? recent.map(item => `

            <tr>
                <td>${escapeHTML(item.institutionName)}</td>
                <td>${escapeHTML(item.facility)}</td>
                <td>${conditionBadge(item.condition)}</td>
                <td>${escapeHTML(item.date)}</td>
            </tr>

        `).join("") : `
            <tr>
                <td colspan="4" class="text-center text-muted">No inspections available.</td>
            </tr>
        `;
}

function conditionBadge(condition) {

    const className = condition === "Good"
        ? "condition-good"
        : condition === "Average"
            ? "condition-average"
            : "condition-poor";

    return `<span class="condition-badge ${className}">${escapeHTML(condition)}</span>`;
}

// SCHOOL DIRECTORY

function displaySchools(search = "") {

    const filtered = schools.filter(school =>
        school.name.toLowerCase().includes(search.toLowerCase()) ||
        school.location.toLowerCase().includes(search.toLowerCase())
    );

    document.getElementById("schoolList").innerHTML =
        filtered.length ? filtered.map(school => `

            <div class="col-md-6 col-xl-4">

                <div class="institution-card">

                    <div class="stat-icon purple">
                        <i class="bi bi-mortarboard"></i>
                    </div>

                    <h6>${escapeHTML(school.name)}</h6>

                    <p><i class="bi bi-geo-alt"></i> ${escapeHTML(school.location)}</p>

                    <p><i class="bi bi-building"></i> ${escapeHTML(school.type)}</p>

                    <p>${escapeHTML(school.details)}</p>

                    <div class="card-actions">

                        <button class="btn btn-outline-primary btn-sm"
                            onclick="loginAsInstitution('school','${school.id}')">
                            View Profile
                        </button>

                        <button class="btn btn-outline-danger btn-sm"
                            onclick="deleteSchool('${school.id}')">
                            Delete
                        </button>

                    </div>

                </div>

            </div>

        `).join("") : `<p class="text-muted">No schools found.</p>`;
}

document.getElementById("schoolSearch").addEventListener("input", function() {
    displaySchools(this.value);
});

document.getElementById("schoolForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("newSchoolName").value.trim();

    if (schools.some(school => school.name.toLowerCase() === name.toLowerCase())) {
        showToast("School already exists.");
        return;
    }

    const school = {
        id: "school_" + Date.now(),
        name,
        location: document.getElementById("newSchoolLocation").value.trim(),
        type: document.getElementById("newSchoolType").value,
        password: document.getElementById("newSchoolPassword").value,
        details: document.getElementById("newSchoolDetails").value.trim()
    };

    schools.push(school);

    saveData(STORAGE.schools, schools);

    this.reset();

    displaySchools();
    updateDashboard();
    populateInspectionInstitutions();

    bootstrap.Collapse.getOrCreateInstance(document.getElementById("addSchoolForm")).hide();

    showToast("School added successfully.");

});

function deleteSchool(id) {

    if (!confirm("Are you sure you want to delete this school?")) return;

    schools = schools.filter(school => school.id !== id);

    saveData(STORAGE.schools, schools);

    displaySchools();
    updateDashboard();
    populateInspectionInstitutions();

    showToast("School deleted.");
}

// COLLEGE DIRECTORY

function displayColleges(search = "") {

    const filtered = colleges.filter(college =>
        college.name.toLowerCase().includes(search.toLowerCase()) ||
        college.location.toLowerCase().includes(search.toLowerCase())
    );

    document.getElementById("collegeList").innerHTML =
        filtered.length ? filtered.map(college => `

            <div class="col-md-6 col-xl-4">

                <div class="institution-card">

                    <div class="stat-icon blue">
                        <i class="bi bi-building"></i>
                    </div>

                    <h6>${escapeHTML(college.name)}</h6>

                    <p><i class="bi bi-geo-alt"></i> ${escapeHTML(college.location)}</p>

                    <p><i class="bi bi-building"></i> ${escapeHTML(college.category)}</p>

                    <p>College Score: <strong>${Number(college.score) || 0}/100</strong></p>

                    <p>${college.latitude != null && college.longitude != null
                        ? "Map location available"
                        : "Map location not added"}</p>

                    <div class="card-actions">

                        <button class="btn btn-outline-primary btn-sm"
                            onclick="loginAsInstitution('college','${college.id}')">
                            View Profile
                        </button>

                        <button class="btn btn-outline-danger btn-sm"
                            onclick="deleteCollege('${college.id}')">
                            Delete
                        </button>

                    </div>

                </div>

            </div>

        `).join("") : `<p class="text-muted">No colleges found.</p>`;
}

document.getElementById("collegeSearch").addEventListener("input", function() {
    displayColleges(this.value);
});

document.getElementById("collegeForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("newCollegeName").value.trim();

    if (colleges.some(college => college.name.toLowerCase() === name.toLowerCase())) {
        showToast("College already exists.");
        return;
    }

    const latitude = document.getElementById("collegeLatitude").value;
    const longitude = document.getElementById("collegeLongitude").value;

    if (latitude === "" || longitude === "") {
        showToast("Please select college location on the map.");
        return;
    }

    const score = Number(document.getElementById("newCollegeScore").value);

    if (!Number.isFinite(score) || score < 0 || score > 100) {
        showToast("Enter a score between 0 and 100.");
        return;
    }

    const college = {
        id: "college_" + Date.now(),
        name,
        location: document.getElementById("newCollegeLocation").value.trim(),
        category: document.getElementById("newCollegeCategory").value,
        password: document.getElementById("newCollegePassword").value,
        score,
        latitude: Number(latitude),
        longitude: Number(longitude),
        details: document.getElementById("newCollegeDetails").value.trim()
    };

    colleges.push(college);

    saveData(STORAGE.colleges, colleges);

    this.reset();

    document.getElementById("collegeLatitude").value = "";
    document.getElementById("collegeLongitude").value = "";

    document.getElementById("collegeLocationStatus").textContent = "No location selected.";

    if (collegeMarker) {
        collegeMap.removeLayer(collegeMarker);
        collegeMarker = null;
    }

    displayColleges();
    displayRankingGraph();
    updateDashboard();
    populateInspectionInstitutions();

    bootstrap.Collapse.getOrCreateInstance(document.getElementById("addCollegeForm")).hide();

    showToast("College added successfully.");

});

function deleteCollege(id) {

    if (!confirm("Are you sure you want to delete this college?")) return;

    colleges = colleges.filter(college => college.id !== id);

    saveData(STORAGE.colleges, colleges);

    displayColleges();
    displayRankingGraph();
    updateDashboard();
    populateInspectionInstitutions();

    showToast("College deleted.");
}

// COLLEGE RANKING

function displayRankingGraph() {

    const sorted = [...colleges].sort((a, b) => Number(b.score || 0) - Number(a.score || 0));

    document.getElementById("rankingGraph").innerHTML =
        sorted.length ? sorted.map(college => {

            const score = Math.max(0, Math.min(100, Number(college.score) || 0));

            return `

                <div class="ranking-row">

                    <div class="ranking-info">
                        <span>${escapeHTML(college.name)}</span>
                        <span>${score}/100</span>
                    </div>

                    <div class="ranking-track">
                        <div class="ranking-fill" style="width:${score}%"></div>
                    </div>

                </div>

            `;

        }).join("") : `<p class="text-muted">No colleges available.</p>`;
}

// INSPECTION

function populateInspectionInstitutions() {

    const select = document.getElementById("inspectionInstitution");

    select.innerHTML = `<option value="">Select Institution</option>`;

    getAllInstitutions().forEach(item => {

        select.innerHTML += `
            <option value="${item.institutionType}|${escapeHTML(item.id)}">
                ${escapeHTML(item.name)} (${item.institutionType})
            </option>
        `;

    });

}

document.getElementById("inspectionForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const selected = document.getElementById("inspectionInstitution").value;

    if (!selected) return;

    const [institutionType, institutionId] = selected.split("|");

    const institution = getAllInstitutions().find(item =>
        item.id === institutionId && item.institutionType === institutionType
    );

    if (!institution) {
        showToast("Institution not found.");
        return;
    }

    const inspection = {

        id: "inspection_" + Date.now(),

        institutionId,
        institutionType,

        institutionName: institution.name,

        date: document.getElementById("inspectionDate").value,

        inspector: document.getElementById("inspectorName").value.trim(),

        facility: document.getElementById("facilityName").value,

        condition: document.getElementById("facilityCondition").value,

        notes: document.getElementById("inspectionNotes").value.trim()

    };

    inspections.push(inspection);

    saveData(STORAGE.inspections, inspections);

    this.reset();

    displayInspectionHistory();
    updateDashboard();

    showToast("Inspection saved successfully.");

});

function displayInspectionHistory() {

    const history = [...inspections].reverse();

    document.getElementById("inspectionHistory").innerHTML =
        history.length ? history.map(item => `

            <tr>
                <td>${escapeHTML(item.institutionName)}</td>
                <td>${escapeHTML(item.facility)}</td>
                <td>${conditionBadge(item.condition)}</td>
                <td>${escapeHTML(item.inspector)}</td>
                <td>${escapeHTML(item.date)}</td>
            </tr>

        `).join("") : `
            <tr>
                <td colspan="5" class="text-center text-muted">No inspection records found.</td>
            </tr>
        `;
}

// FEEDBACK

document.getElementById("feedbackForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const item = {

        id: "feedback_" + Date.now(),

        name: document.getElementById("feedbackName").value.trim(),

        institution: document.getElementById("feedbackInstitution").value.trim(),

        message: document.getElementById("feedbackMessage").value.trim(),

        date: new Date().toLocaleDateString()

    };

    feedback.push(item);

    saveData(STORAGE.feedback, feedback);

    this.reset();

    updateDashboard();

    showToast("Feedback submitted successfully.");

});

// LOGIN

function loginAsInstitution(type, id) {

    const institution = getAllInstitutions().find(item =>
        item.id === id && item.institutionType === type
    );

    if (!institution) return;

    sessionStorage.setItem("sfht_logged_in", JSON.stringify({
        id: institution.id,
        type: type
    }));

    window.location.href = "institution.html";
}

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("loginInstitution").value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;

    const institution = getAllInstitutions().find(item =>
        item.name.toLowerCase() === name && item.password === password
    );

    if (!institution) {

        document.getElementById("loginError").textContent =
            "Invalid institution name or password.";

        return;
    }

    sessionStorage.setItem("sfht_logged_in", JSON.stringify({
        id: institution.id,
        type: institution.institutionType
    }));

    window.location.href = "institution.html";

});

// INITIALIZE

function initializeApp() {

    displaySchools();
    displayColleges();

    displayRankingGraph();

    displayInspectionHistory();

    populateInspectionInstitutions();

    updateDashboard();

    document.getElementById("inspectionDate").value =
        new Date().toISOString().split("T")[0];

}

initializeApp();