
let internships = [];

let saved = JSON.parse(localStorage.getItem("savedInternships")) || [];
let applied = JSON.parse(localStorage.getItem("appliedInternships")) || [];

const grid = document.getElementById("internshipGrid");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const modeFilter = document.getElementById("modeFilter");
const sortFilter = document.getElementById("sortFilter");

const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");

const applicationModal = document.getElementById("applicationModal");
const applicationForm = document.getElementById("applicationForm");
const applicationMessage = document.getElementById("applicationMessage");
const applicationSubmitButton = applicationForm.querySelector(
    'button[type="submit"]'
);

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Load internships
async function loadInternships() {
    loadingMessage.hidden = false;
    errorMessage.hidden = true;
    grid.innerHTML = "";

    try {
        const response = await fetch("/api/board/internships");

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
            throw new Error("Invalid API response");
        }

        internships = result.data;
        loadingMessage.hidden = true;

        renderInternships();

    } catch (error) {
        console.error("Internship loading failed:", error);
        loadingMessage.hidden = true;
        errorMessage.hidden = false;

        document.getElementById("resultCount").textContent = "Unavailable";
        document.getElementById("totalCount").textContent = "0";
    }
}

// Render internship cards
function renderInternships() {
    let results = internships.filter(item => {
        const query = searchInput.value.toLowerCase();

        const searchableText = [
            item.title,
            item.domain,
            item.location,
            ...(Array.isArray(item.skills) ? item.skills : [])
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(query);

        const matchesDomain =
            domainFilter.value === "all" ||
            item.domain === domainFilter.value;

        const matchesMode =
            modeFilter.value === "all" ||
            item.mode === modeFilter.value;

        return matchesSearch && matchesDomain && matchesMode;
    });

    if (sortFilter.value === "az") {
        results.sort((a, b) => a.title.localeCompare(b.title));
    }

    grid.innerHTML = results.map(item => {
        const isSaved = saved.includes(item.id);
        const isApplied = applied.includes(item.id);

        return `
            <article class="internship-card">
                <div class="card-top">
                    <div class="company-icon">💼</div>

                    <button class="bookmark-btn ${isSaved ? "saved" : ""}"
                        data-save="${escapeHTML(item.id)}"
                        aria-label="Save ${escapeHTML(item.title)}">
                        ${isSaved ? "♥" : "♡"}
                    </button>
                </div>

                <h3>${escapeHTML(item.title)}</h3>
                <p class="company-name">${escapeHTML(item.location)}</p>

                <div class="tag-list">
                    <span class="tag">${escapeHTML(item.domain)}</span>
                    <span class="tag">${escapeHTML(item.mode)}</span>
                </div>

                <div class="card-info">
                    <span>👥 ${escapeHTML(item.openings)} Openings</span>
                </div>

                <p><b>Skills:</b> ${escapeHTML(
                    Array.isArray(item.skills)
                        ? item.skills.join(", ")
                        : item.skills
                )}</p>

                <div class="card-actions">
                    <button class="details-btn"
                        data-details="${escapeHTML(item.id)}">
                        Details
                    </button>

                    <button class="apply-btn"
                        data-apply="${escapeHTML(item.id)}"
                        ${isApplied ? "disabled" : ""}>
                        ${isApplied ? "Applied ✓" : "Apply"}
                    </button>
                </div>
            </article>
        `;
    }).join("");

    document.getElementById("emptyMessage").hidden = results.length !== 0;

    document.getElementById("resultCount").textContent =
        results.length + " opportunities";

    updateDashboard();
}

// Dashboard update
function updateDashboard() {
    document.getElementById("totalCount").textContent = internships.length;
    document.getElementById("savedCount").textContent = saved.length;
    document.getElementById("appliedCount").textContent = applied.length;

    document.getElementById("savedList").innerHTML =
        internships
            .filter(item => saved.includes(item.id))
            .map(item => `<div class="list-item">♥ ${escapeHTML(item.title)}</div>`)
            .join("") || "<p>No saved internships yet.</p>";

    document.getElementById("applicationList").innerHTML =
        internships
            .filter(item => applied.includes(item.id))
            .map(item => `<div class="list-item">✓ ${escapeHTML(item.title)} – Application submitted</div>`)
            .join("") || "<p>No applications recorded yet.</p>";
}

// Card button actions
grid.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    const detailsButton = event.target.closest("[data-details]");
    const applyButton = event.target.closest("[data-apply]");

    // Save internship
    if (saveButton) {
        const id = saveButton.dataset.save;

        saved = saved.includes(id)
            ? saved.filter(itemId => itemId !== id)
            : [...saved, id];

        localStorage.setItem("savedInternships", JSON.stringify(saved));
        renderInternships();
    }

    // View details
    if (detailsButton) {
        const item = internships.find(
            internship => internship.id === detailsButton.dataset.details
        );

        if (!item) return;

        document.getElementById("modalBody").innerHTML = `
            <h2 id="modalTitle">${escapeHTML(item.title)}</h2>
            <p><b>Domain:</b> ${escapeHTML(item.domain)}</p>
            <p><b>Location:</b> ${escapeHTML(item.location)}</p>
            <p><b>Mode:</b> ${escapeHTML(item.mode)}</p>
            <p><b>Openings:</b> ${escapeHTML(item.openings)}</p>
            <p><b>Skills:</b> ${escapeHTML(
                Array.isArray(item.skills) ? item.skills.join(", ") : item.skills
            )}</p>
        `;

        document.getElementById("detailsModal").hidden = false;
        document.getElementById("closeModal").focus();
    }

    // Open application form
    if (applyButton) {
        const id = applyButton.dataset.apply;

        if (applied.includes(id)) return;

        const item = internships.find(internship => internship.id === id);

        if (!item) return;

        applicationForm.reset();
        applicationMessage.textContent = "";

        document.getElementById("applicationInternshipId").value = id;

        document.getElementById("applicationTitle").textContent =
            "Apply for " + item.title;

        applicationModal.hidden = false;
        document.getElementById("applicantName").focus();
    }
});

// Submit application to backend
applicationForm.addEventListener("submit", async event => {
    event.preventDefault();

    const formData = new FormData(applicationForm);

    const applicationData = {
        internship_id: formData.get("internship_id"),
        applicant_name: formData.get("applicant_name").trim(),
        email: formData.get("email").trim(),
        phone: formData.get("phone").trim(),
        resume_url: formData.get("resume_url").trim()
    };

    applicationSubmitButton.disabled = true;
    applicationSubmitButton.textContent = "Submitting...";
    applicationMessage.textContent = "Please wait...";

    try {
        const response = await fetch("/api/applications", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(applicationData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Application failed");
        }

        if (!applied.includes(applicationData.internship_id)) {
            applied.push(applicationData.internship_id);

            localStorage.setItem(
                "appliedInternships",
                JSON.stringify(applied)
            );
        }

        applicationMessage.textContent = result.message;
        applicationMessage.style.color = "green";

        renderInternships();

    } catch (error) {
        applicationMessage.textContent = error.message;
        applicationMessage.style.color = "red";

    } finally {
        applicationSubmitButton.disabled = false;
        applicationSubmitButton.textContent = "Submit Application";
    }
});

// Close application form
document.getElementById("closeApplicationModal")
    .addEventListener("click", () => {
        applicationModal.hidden = true;
    });

applicationModal.addEventListener("click", event => {
    if (event.target === applicationModal) {
        applicationModal.hidden = true;
    }
});

// Close details modal
document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("detailsModal").hidden = true;
});

document.getElementById("detailsModal").addEventListener("click", event => {
    if (event.target.id === "detailsModal") {
        event.currentTarget.hidden = true;
    }
});

// Escape key closes modals
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.getElementById("detailsModal").hidden = true;
        applicationModal.hidden = true;
    }
});

// Dark mode
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const dark = document.body.classList.contains("dark");

    localStorage.setItem("darkMode", dark);
    document.getElementById("themeToggle").textContent =
        dark ? "☀" : "☾";
});

if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
    document.getElementById("themeToggle").textContent = "☀";
}

// Search and filters
searchInput.addEventListener("input", renderInternships);

document.getElementById("searchButton")
    .addEventListener("click", renderInternships);

domainFilter.addEventListener("change", renderInternships);
modeFilter.addEventListener("change", renderInternships);
sortFilter.addEventListener("change", renderInternships);

// Retry
document.getElementById("retryButton")
    .addEventListener("click", loadInternships);

// Initial load
loadInternships();
