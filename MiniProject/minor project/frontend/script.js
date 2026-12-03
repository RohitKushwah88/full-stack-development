// DATABASE

let schools = JSON.parse(localStorage.getItem("schools")) || [];

let facilities = JSON.parse(localStorage.getItem("facilities")) || [];

let inspections = JSON.parse(localStorage.getItem("inspections")) || [];


// SAVE DATA

function saveData() {

    localStorage.setItem("schools", JSON.stringify(schools));

    localStorage.setItem("facilities", JSON.stringify(facilities));

    localStorage.setItem("inspections", JSON.stringify(inspections));

}


// NAVIGATION

function showPage(page, element) {

    document.querySelectorAll(".page").forEach(function(section) {
        section.classList.add("d-none");
    });

    document.getElementById(page).classList.remove("d-none");

    document.querySelectorAll(".nav-links li").forEach(function(item) {
        item.classList.remove("active");
    });

    element.classList.add("active");

    document.getElementById("pageTitle").innerText =
        page.charAt(0).toUpperCase() + page.slice(1);

    updateDashboard();

}


// FORM TOGGLE

function toggleForm(id) {

    document.getElementById(id).classList.toggle("d-none");

}


// SCHOOL MANAGEMENT

document.getElementById("addSchoolForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let school = {

        id: Date.now(),

        name: document.getElementById("schoolName").value.trim(),

        code: document.getElementById("schoolCode").value.trim(),

        location: document.getElementById("schoolLocation").value.trim(),

        type: document.getElementById("schoolType").value

    };

    if (schools.some(s => s.code.toLowerCase() === school.code.toLowerCase())) {
        alert("School code already exists!");
        return;
    }

    schools.push(school);

    saveData();

    this.reset();

    toggleForm("schoolForm");

    renderSchools();

    updateDashboard();

    alert("School added successfully!");

});


// DISPLAY SCHOOLS

function renderSchools() {

    let table = document.getElementById("schoolTable");

    table.innerHTML = "";

    if (schools.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">No schools registered.</td>
            </tr>
        `;

    }

    schools.forEach(function(school) {

        table.innerHTML += `

            <tr>
                <td>${escapeHTML(school.name)}</td>
                <td>${escapeHTML(school.code)}</td>
                <td>${escapeHTML(school.location)}</td>
                <td>${escapeHTML(school.type)}</td>

                <td>
                    <button class="btn btn-danger btn-sm"
                    onclick="deleteSchool(${school.id})">
                    Delete
                    </button>
                </td>

            </tr>

        `;

    });

    updateSchoolOptions();

}


// DELETE SCHOOL

function deleteSchool(id) {

    let hasFacilities = facilities.some(f => f.schoolId === id);

    if (hasFacilities) {
        alert("Delete this school's facilities first.");
        return;
    }

    if (!confirm("Are you sure you want to delete this school?")) return;

    schools = schools.filter(school => school.id !== id);

    saveData();

    renderSchools();

    updateDashboard();

}


// FACILITY MANAGEMENT

document.getElementById("addFacilityForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let facility = {

        id: Date.now(),

        schoolId: Number(document.getElementById("facilitySchool").value),

        name: document.getElementById("facilityName").value,

        quantity: Number(document.getElementById("facilityQuantity").value)

    };

    if (!facility.schoolId) {
        alert("Please register a school first.");
        return;
    }

    facilities.push(facility);

    saveData();

    this.reset();

    toggleForm("facilityForm");

    renderFacilities();

    updateDashboard();

    alert("Facility added successfully!");

});


// SCHOOL DROPDOWNS

function updateSchoolOptions() {

    let dropdowns = [
        document.getElementById("facilitySchool"),
        document.getElementById("inspectionSchool")
    ];

    dropdowns.forEach(function(dropdown) {

        let previousValue = dropdown.value;

        dropdown.innerHTML = '<option value="">Select School</option>';

        schools.forEach(function(school) {

            dropdown.innerHTML += `
                <option value="${school.id}">
                    ${escapeHTML(school.name)}
                </option>
            `;

        });

        dropdown.value = previousValue;

    });

    updateInspectionFacilities();

}


// DISPLAY FACILITIES

function renderFacilities() {

    let table = document.getElementById("facilityTable");

    table.innerHTML = "";

    if (facilities.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="4" class="text-center">No facilities added.</td>
            </tr>
        `;

    }

    facilities.forEach(function(facility) {

        let school = schools.find(s => s.id === facility.schoolId);

        table.innerHTML += `

            <tr>
                <td>${school ? escapeHTML(school.name) : "Unknown"}</td>
                <td>${escapeHTML(facility.name)}</td>
                <td>${facility.quantity}</td>

                <td>
                    <button class="btn btn-danger btn-sm"
                    onclick="deleteFacility(${facility.id})">
                    Delete
                    </button>
                </td>

            </tr>

        `;

    });

    updateInspectionFacilities();

}


// DELETE FACILITY

function deleteFacility(id) {

    if (inspections.some(i => i.facilityId === id)) {
        alert("This facility has inspection records. Delete those records first.");
        return;
    }

    if (!confirm("Delete this facility?")) return;

    facilities = facilities.filter(f => f.id !== id);

    saveData();

    renderFacilities();

    updateDashboard();

}


// INSPECTION DROPDOWN

document.getElementById("inspectionSchool").addEventListener("change", function() {

    updateInspectionFacilities();

});


function updateInspectionFacilities() {

    let schoolId = Number(document.getElementById("inspectionSchool").value);

    let dropdown = document.getElementById("inspectionFacility");

    dropdown.innerHTML = '<option value="">Select Facility</option>';

    facilities.filter(f => f.schoolId === schoolId).forEach(function(facility) {

        dropdown.innerHTML += `
            <option value="${facility.id}">
                ${escapeHTML(facility.name)}
            </option>
        `;

    });

}


// HEALTH SCORE

function getScore(condition) {

    if (condition === "Good") return 100;

    if (condition === "Average") return 60;

    if (condition === "Poor") return 20;

    return 0;

}


// INSPECTION SUBMISSION

document.getElementById("inspectionForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    let schoolId = Number(document.getElementById("inspectionSchool").value);

    let facilityId = Number(document.getElementById("inspectionFacility").value);

    let condition = document.getElementById("condition").value;

    let date = document.getElementById("inspectionDate").value;

    let problem = document.getElementById("problem").value.trim();

    let photoInput = document.getElementById("inspectionPhoto");

    let photo = "";

    if (photoInput.files.length > 0) {

        try {

            photo = await compressImage(photoInput.files[0]);

        } catch(error) {

            alert("Unable to process image. Please select another image.");
            return;

        }

    }

    let inspection = {

        id: Date.now(),

        schoolId: schoolId,

        facilityId: facilityId,

        condition: condition,

        score: getScore(condition),

        date: date,

        problem: problem,

        photo: photo

    };

    inspections.push(inspection);

    try {

        saveData();

    } catch(error) {

        inspections.pop();

        alert("Browser storage is full. Remove some old photos and try again.");

        return;

    }

    this.reset();

    document.getElementById("inspectionDate").value =
        new Date().toISOString().split("T")[0];

    renderInspections();

    updateDashboard();

    alert("Inspection submitted successfully!");

});


// IMAGE COMPRESSION

function compressImage(file) {

    return new Promise(function(resolve, reject) {

        if (!file.type.startsWith("image/")) {
            reject("Invalid file");
            return;
        }

        let reader = new FileReader();

        reader.onload = function(event) {

            let image = new Image();

            image.onload = function() {

                let canvas = document.createElement("canvas");

                let maxSize = 800;

                let scale = Math.min(1, maxSize / Math.max(image.width, image.height));

                canvas.width = image.width * scale;

                canvas.height = image.height * scale;

                let context = canvas.getContext("2d");

                context.drawImage(image, 0, 0, canvas.width, canvas.height);

                resolve(canvas.toDataURL("image/jpeg", 0.65));

            };

            image.onerror = reject;

            image.src = event.target.result;

        };

        reader.onerror = reject;

        reader.readAsDataURL(file);

    });

}


// DISPLAY INSPECTIONS

function renderInspections() {

    let table = document.getElementById("inspectionTable");

    table.innerHTML = "";

    if (inspections.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">No inspection records found.</td>
            </tr>
        `;

    }

    inspections.forEach(function(item) {

        let school = schools.find(s => s.id === item.schoolId);

        let facility = facilities.find(f => f.id === item.facilityId);

        table.innerHTML += `

            <tr>

                <td>${school ? escapeHTML(school.name) : "Unknown"}</td>

                <td>${facility ? escapeHTML(facility.name) : "Unknown"}</td>

                <td>
                    <span class="badge-${item.condition.toLowerCase()}">
                        ${escapeHTML(item.condition)}
                    </span>
                </td>

                <td>${item.score}%</td>

                <td>${escapeHTML(item.date)}</td>

                <td>
                    ${item.photo ?
                    `<a href="${item.photo}" target="_blank" rel="noopener">
                    View Photo</a>` : "No Photo"}
                </td>

                <td>
                    <button class="btn btn-danger btn-sm"
                    onclick="deleteInspection(${item.id})">
                    Delete
                    </button>
                </td>

            </tr>

        `;

    });

}


// DELETE INSPECTION

function deleteInspection(id) {

    if (!confirm("Delete this inspection record?")) return;

    inspections = inspections.filter(i => i.id !== id);

    saveData();

    renderInspections();

    updateDashboard();

}


// DASHBOARD

function updateDashboard() {

    document.getElementById("totalSchools").innerText = schools.length;

    document.getElementById("totalFacilities").innerText = facilities.length;

    document.getElementById("totalInspections").innerText = inspections.length;

    let totalScore = inspections.reduce((sum, item) => sum + item.score, 0);

    let average = inspections.length
        ? Math.round(totalScore / inspections.length)
        : 0;

    document.getElementById("averageHealth").innerText = average + "%";


    // FACILITY OVERVIEW

    let overview = document.getElementById("facilityOverview");

    if (inspections.length === 0) {

        overview.innerHTML = '<p class="text-muted">No inspection data available.</p>';

    } else {

        let conditions = ["Good", "Average", "Poor"];

        overview.innerHTML = conditions.map(function(condition) {

            let count = inspections.filter(i => i.condition === condition).length;

            let percentage = Math.round(count / inspections.length * 100);

            return `

                <div class="overview-item">

                    <div>
                        <strong>${condition}</strong>
                        <span>${percentage}%</span>
                    </div>

                    <div class="progress">
                        <div class="progress-bar"
                        style="width:${percentage}%"></div>
                    </div>

                </div>

            `;

        }).join("");

    }


    // RECENT INSPECTIONS

    let recent = document.getElementById("recentInspections");

    let latest = [...inspections].sort((a, b) =>
        new Date(b.date) - new Date(a.date)
    ).slice(0, 5);

    recent.innerHTML = "";

    if (latest.length === 0) {

        recent.innerHTML = `
            <tr><td colspan="4" class="text-center">No inspection records found.</td></tr>
        `;

    }

    latest.forEach(function(item) {

        let school = schools.find(s => s.id === item.schoolId);

        let facility = facilities.find(f => f.id === item.facilityId);

        recent.innerHTML += `

            <tr>
                <td>${school ? escapeHTML(school.name) : "Unknown"}</td>
                <td>${facility ? escapeHTML(facility.name) : "Unknown"}</td>
                <td>${escapeHTML(item.condition)}</td>
                <td>${escapeHTML(item.date)}</td>
            </tr>

        `;

    });


    // REPORTS

    document.getElementById("goodCount").innerText =
        inspections.filter(i => i.condition === "Good").length;

    document.getElementById("averageCount").innerText =
        inspections.filter(i => i.condition === "Average").length;

    document.getElementById("poorCount").innerText =
        inspections.filter(i => i.condition === "Poor").length;


    renderReports();

}


// REPORTS

function renderReports() {

    let table = document.getElementById("reportTable");

    table.innerHTML = "";

    if (inspections.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">No reports available.</td>
            </tr>
        `;

    }

    inspections.forEach(function(item) {

        let school = schools.find(s => s.id === item.schoolId);

        let facility = facilities.find(f => f.id === item.facilityId);

        table.innerHTML += `

            <tr>

                <td>${school ? escapeHTML(school.name) : "Unknown"}</td>

                <td>${facility ? escapeHTML(facility.name) : "Unknown"}</td>

                <td>${escapeHTML(item.condition)}</td>

                <td>${item.score}%</td>

                <td>${escapeHTML(item.problem || "No description")}</td>

                <td>${escapeHTML(item.date)}</td>

            </tr>

        `;

    });

}


// SAFE TEXT DISPLAY

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(char) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];

    });

}


// INITIALIZATION

function initializeApp() {

    renderSchools();

    renderFacilities();

    renderInspections();

    updateDashboard();

    document.getElementById("inspectionDate").value =
        new Date().toISOString().split("T")[0];

}

initializeApp();