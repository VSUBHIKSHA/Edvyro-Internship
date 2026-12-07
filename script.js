
const internships = [
    {
        id: 1, title: "Frontend Developer Intern",
        company: "TechNova Solutions", domain: "Web Development",
        mode: "Remote", duration: "15 Days", stipend: "Unpaid",
        icon: "💻", skills: "HTML CSS JavaScript",
        description: "Build responsive web interfaces and learn modern frontend development."
    },
    {
        id: 2, title: "Java Developer Intern",
        company: "CodeCraft Technologies", domain: "Programming",
        mode: "Hybrid", duration: "30 Days", stipend: "Paid",
        icon: "☕", skills: "Java OOP SQL",
        description: "Develop Java applications and understand object-oriented programming."
    },
    {
        id: 3, title: "Data Science Intern",
        company: "DataSphere", domain: "Data Science",
        mode: "Remote", duration: "45 Days", stipend: "Unpaid",
        icon: "📊", skills: "Python Analytics Data",
        description: "Explore datasets and learn data analysis techniques."
    },
    {
        id: 4, title: "UI/UX Design Intern",
        company: "Pixel Studio", domain: "UI/UX Design",
        mode: "On-site", duration: "30 Days", stipend: "Paid",
        icon: "🎨", skills: "Figma Design Prototyping",
        description: "Create user-friendly interfaces and interactive prototypes."
    },
    {
        id: 5, title: "Full Stack Developer",
        company: "WebCore Technologies", domain: "Web Development",
        mode: "Remote", duration: "60 Days", stipend: "Paid",
        icon: "🌐", skills: "HTML CSS JavaScript",
        description: "Learn frontend and backend development through practical tasks."
    },
    {
        id: 6, title: "Software Developer Intern",
        company: "Innovate Labs", domain: "Programming",
        mode: "Hybrid", duration: "30 Days", stipend: "Unpaid",
        icon: "⚙️", skills: "Java Programming DSA",
        description: "Work on software development tasks and strengthen coding skills."
    }
];

let saved = JSON.parse(localStorage.getItem("savedInternships")) || [];
let applied = JSON.parse(localStorage.getItem("appliedInternships")) || [];

const grid = document.getElementById("internshipGrid");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const modeFilter = document.getElementById("modeFilter");
const sortFilter = document.getElementById("sortFilter");

function renderInternships() {
    let results = internships.filter(item => {
        const query = searchInput.value.toLowerCase();
        const matchesSearch =
            (item.title + item.company + item.skills + item.domain)
            .toLowerCase().includes(query);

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

    grid.innerHTML = results.map(item => `
        <article class="internship-card">
            <div class="card-top">
                <div class="company-icon">${item.icon}</div>
                <button class="bookmark-btn ${saved.includes(item.id) ? "saved" : ""}"
                    data-save="${item.id}"
                    aria-label="Save ${item.title}">
                    ${saved.includes(item.id) ? "♥" : "♡"}
                </button>
            </div>
            <h3>${item.title}</h3>
            <p class="company-name">${item.company}</p>
            <div class="tag-list">
                <span class="tag">${item.domain}</span>
                <span class="tag">${item.mode}</span>
            </div>
            <div class="card-info">
                <span>◷ ${item.duration}</span>
                <span>₹ ${item.stipend}</span>
            </div>
            <div class="card-actions">
                <button class="details-btn" data-details="${item.id}">Details</button>
                <button class="apply-btn" data-apply="${item.id}">
                    ${applied.includes(item.id) ? "Applied ✓" : "Apply"}
                </button>
            </div>
        </article>
    `).join("");

    document.getElementById("emptyMessage").hidden = results.length !== 0;
    document.getElementById("resultCount").textContent =
        results.length + " opportunities";

    updateDashboard();
}

function updateDashboard() {
    document.getElementById("totalCount").textContent = internships.length;
    document.getElementById("savedCount").textContent = saved.length;
    document.getElementById("appliedCount").textContent = applied.length;

    document.getElementById("savedList").innerHTML =
        internships.filter(i => saved.includes(i.id))
        .map(i => `<div class="list-item">♥ ${i.title} – ${i.company}</div>`)
        .join("") || "<p>No saved internships yet.</p>";

    document.getElementById("applicationList").innerHTML =
        internships.filter(i => applied.includes(i.id))
        .map(i => `<div class="list-item">✓ ${i.title} – Application recorded</div>`)
        .join("") || "<p>No applications recorded yet.</p>";
}

grid.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    const detailsButton = event.target.closest("[data-details]");
    const applyButton = event.target.closest("[data-apply]");

    if (saveButton) {
        const id = Number(saveButton.dataset.save);
        saved = saved.includes(id)
            ? saved.filter(x => x !== id)
            : [...saved, id];

        localStorage.setItem("savedInternships", JSON.stringify(saved));
        renderInternships();
    }

    if (detailsButton) {
        const item = internships.find(i => i.id === Number(detailsButton.dataset.details));
        document.getElementById("modalBody").innerHTML = `
            <h2 id="modalTitle">${item.title}</h2>
            <p class="company-name">${item.company}</p>
            <p>${item.description}</p>
            <br>
            <p><b>Domain:</b> ${item.domain}</p>
            <p><b>Mode:</b> ${item.mode}</p>
            <p><b>Duration:</b> ${item.duration}</p>
            <p><b>Stipend:</b> ${item.stipend}</p>
            <p><b>Skills:</b> ${item.skills}</p>
        `;
        document.getElementById("detailsModal").hidden = false;
        document.getElementById("closeModal").focus();
    }

    if (applyButton) {
        const id = Number(applyButton.dataset.apply);
        if (!applied.includes(id)) {
            applied.push(id);
            localStorage.setItem("appliedInternships", JSON.stringify(applied));
            renderInternships();
        }
    }
});

document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("detailsModal").hidden = true;
});

document.getElementById("detailsModal").addEventListener("click", e => {
    if (e.target.id === "detailsModal") {
        e.currentTarget.hidden = true;
    }
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        document.getElementById("detailsModal").hidden = true;
    }
});

document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const dark = document.body.classList.contains("dark");
    localStorage.setItem("darkMode", dark);
    document.getElementById("themeToggle").textContent = dark ? "☀" : "☾";
});

if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
    document.getElementById("themeToggle").textContent = "☀";
}

searchInput.addEventListener("input", renderInternships);
document.getElementById("searchButton").addEventListener("click", renderInternships);
domainFilter.addEventListener("change", renderInternships);
modeFilter.addEventListener("change", renderInternships);
sortFilter.addEventListener("change", renderInternships);

renderInternships();
