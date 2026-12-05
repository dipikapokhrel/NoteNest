
const materials = [
    {
        title: "Database Management System",
        subject: "DBMS",
        category: "notes",
        semester: "4",
        type: "PDF"
    },
    {
        title: "Computer Networks Notes",
        subject: "Networking",
        category: "notes",
        semester: "4",
        type: "PDF"
    },
    {
        title: "Operating System Past Questions",
        subject: "Operating System",
        category: "questions",
        semester: "3",
        type: "PDF"
    },
    {
        title: "Numerical Methods Notebook",
        subject: "Numerical Methods",
        category: "handwritten",
        semester: "4",
        type: "PDF"
    }
];

function searchMaterials() {

    const keyword = document
        .getElementById("searchInput")
        .value.toLowerCase().trim();

    const category = document
        .getElementById("category").value;

    const semester = document
        .getElementById("semester").value;

    const filtered = materials.filter(item => {

        const matchesKeyword =
            item.title.toLowerCase().includes(keyword) ||
            item.subject.toLowerCase().includes(keyword);

        const matchesCategory =
            category === "all" || item.category === category;

        const matchesSemester =
            semester === "all" || item.semester === semester;

        return matchesKeyword &&
               matchesCategory &&
               matchesSemester;
    });

    displayResults(filtered);
}

function displayResults(data) {

    const results = document.getElementById("results");

    results.innerHTML = "";

    if (data.length === 0) {
        results.innerHTML =
            '<div class="no-results">No study materials found. Try another search.</div>';
        return;
    }

    data.forEach(item => {

        results.innerHTML += `
            <div class="material-card">
                <h3>📄 ${item.title}</h3>
                <p>Subject: ${item.subject}</p>
                <p>Semester: ${item.semester}</p>
                <p>Type: ${item.type}</p>
                <button onclick="alert('PDF upload and download feature will be added later.')">
                    View Material
                </button>
            </div>
        `;

    });
}

// Show all materials initially
displayResults(materials);

// Search while typing
document.getElementById("searchInput")
    .addEventListener("input", searchMaterials);

document.getElementById("category")
    .addEventListener("change", searchMaterials);

document.getElementById("semester")
    .addEventListener("change", searchMaterials);
