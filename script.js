const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");
const status = document.getElementById("status");

searchBtn.addEventListener("click", searchPapers);

searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchPapers();
    }
});

async function searchPapers() {

    const query = searchInput.value.trim();

    if (query === "") {
        alert("Please enter a search term.");
        return;
    }

    results.innerHTML = "";
    status.textContent = "Loading research papers...";

    try {

        const response = await fetch(
            `https://api.crossref.org/works?query=${encodeURIComponent(query)}&rows=8`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        status.textContent = "";

        const papers = data?.message?.items || [];

        if (papers.length === 0) {
            status.textContent = "No papers found.";
            return;
        }

        papers.forEach((paper) => {

            const title = paper.title?.[0] || "No Title";

            const authors = paper.author
                ? paper.author
                    .map(author => `${author.given || ""} ${author.family || ""}`)
                    .join(", ")
                : "Unknown";

            const year = paper.created?.["date-parts"]?.[0]?.[0] || "N/A";

            const doi = paper.DOI || "N/A";

            const url = paper.URL || "#";

            results.innerHTML += `
                <div class="paper-card">
                    <h3>${title}</h3>
                    <p><strong>Authors:</strong> ${authors}</p>
                    <p><strong>Year:</strong> ${year}</p>
                    <p><strong>DOI:</strong> ${doi}</p>
                    <a href="${url}" target="_blank">
                        View Research Paper
                    </a>
                </div>
            `;
        });

    } catch (error) {

        console.error(error);

        status.textContent =
            "Something went wrong while fetching the papers.";
    }
}
