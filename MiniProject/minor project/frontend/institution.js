const schools = JSON.parse(localStorage.getItem("sfht_schools") || "[]");

const colleges = JSON.parse(localStorage.getItem("sfht_colleges") || "[]");

const inspections = JSON.parse(localStorage.getItem("sfht_inspections") || "[]");

const session = JSON.parse(sessionStorage.getItem("sfht_logged_in") || "null");

const profileContent = document.getElementById("profileContent");

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

if (!session) {

    window.location.href = "index.html";

} else {

    const institutions = session.type === "school" ? schools : colleges;

    const institution = institutions.find(item => item.id === session.id);

    if (!institution) {

        sessionStorage.removeItem("sfht_logged_in");

        window.location.href = "index.html";

    } else {

        displayProfile(institution);

    }

}

function conditionBadge(condition) {

    const className = condition === "Good"
        ? "condition-good"
        : condition === "Average"
            ? "condition-average"
            : "condition-poor";

    return `<span class="condition-badge ${className}">${escapeHTML(condition)}</span>`;
}

function displayProfile(institution) {

    const institutionInspections = inspections.filter(item =>
        item.institutionId === institution.id &&
        item.institutionType === session.type
    );

    const total = institutionInspections.length;

    const totalScore = institutionInspections.reduce((sum, item) => {

        if (item.condition === "Good") return sum + 100;

        if (item.condition === "Average") return sum + 50;

        return sum;

    }, 0);

    const healthScore = total > 0 ? Math.round(totalScore / total) : 0;

    const isCollege = session.type === "college";

    const hasLocation =
        isCollege &&
        Number.isFinite(Number(institution.latitude)) &&
        Number.isFinite(Number(institution.longitude)) &&
        institution.latitude !== null &&
        institution.longitude !== null;

    profileContent.innerHTML = `

        <div class="profile-hero">

            <span class="small">INSTITUTION PROFILE</span>

            <h2 class="mt-2">${escapeHTML(institution.name)}</h2>

            <p class="mb-0">
                <i class="bi bi-geo-alt"></i>
                ${escapeHTML(institution.location)}
            </p>

        </div>

        <div class="row g-4">

            <div class="col-md-6">

                <div class="profile-data">

                    <h5>Institution Information</h5>

                    <p><strong>Name:</strong> ${escapeHTML(institution.name)}</p>

                    <p><strong>Location:</strong> ${escapeHTML(institution.location)}</p>

                    <p><strong>Type:</strong> ${escapeHTML(institution.type || institution.category)}</p>

                    <p><strong>Details:</strong> ${escapeHTML(institution.details || "No details available.")}</p>

                </div>

            </div>

            <div class="col-md-6">

                <div class="profile-data">

                    <h5>Facility Health Score</h5>

                    <h2 class="mb-3">${healthScore}%</h2>

                    <div class="health-track">
                        <div class="health-fill" style="width:${healthScore}%"></div>
                    </div>

                    <p class="mt-3">Based on ${total} inspection records.</p>

                    ${isCollege ? `
                        <p><strong>College Score:</strong> ${Number(institution.score) || 0}/100</p>
                    ` : ""}

                </div>

            </div>

        </div>

        ${isCollege ? `

            <div class="profile-data">

                <h5><i class="bi bi-geo-alt"></i> College Map Location</h5>

                ${hasLocation ? `

                    <div id="profileMap"></div>

                    <p class="mt-3 mb-1">
                        <strong>Latitude:</strong> ${Number(institution.latitude).toFixed(6)}
                    </p>

                    <p class="mb-0">
                        <strong>Longitude:</strong> ${Number(institution.longitude).toFixed(6)}
                    </p>

                ` : `

                    <p class="text-muted">
                        Map location has not been added for this college.
                    </p>

                `}

            </div>

        ` : ""}

        <div class="profile-data">

            <h5>Inspection History</h5>

            <div class="table-responsive">

                <table class="table align-middle">

                    <thead>
                        <tr>
                            <th>Facility</th>
                            <th>Condition</th>
                            <th>Inspector</th>
                            <th>Date</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${institutionInspections.length ? institutionInspections.map(item => `

                            <tr>
                                <td>${escapeHTML(item.facility)}</td>
                                <td>${conditionBadge(item.condition)}</td>
                                <td>${escapeHTML(item.inspector)}</td>
                                <td>${escapeHTML(item.date)}</td>
                            </tr>

                        `).join("") : `

                            <tr>
                                <td colspan="4" class="text-center text-muted">
                                    No inspection records available.
                                </td>
                            </tr>

                        `}

                    </tbody>

                </table>

            </div>

        </div>

    `;

    if (hasLocation) {
        initializeProfileMap(
            Number(institution.latitude),
            Number(institution.longitude)
        );
    }

}

function initializeProfileMap(latitude, longitude) {

    if (typeof L === "undefined") return;

    const map = L.map("profileMap").setView([latitude, longitude], 16);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    L.marker([latitude, longitude])
        .addTo(map)
        .bindPopup("College Location")
        .openPopup();

}

document.getElementById("logoutButton").addEventListener("click", function() {

    sessionStorage.removeItem("sfht_logged_in");

    window.location.href = "index.html";

});