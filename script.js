let travelData = {};

// Fetch JSON data
fetch("travel_recommendation_api.json")
    .then(response => response.json())
    .then(data => {
        travelData = data;
        console.log("Fetched data:", travelData); // Task 6 check
    })
    .catch(error => console.error("Error loading JSON:", error));

// Search logic
function search() {
    const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    if (!keyword) return;

    // BEACHES
    if (keyword.includes("beach")) {
        travelData.beaches.forEach(beach => {
            createCard(beach.name, beach.imageUrl, beach.description);
        });
    }

    // TEMPLES
    else if (keyword.includes("temple")) {
        travelData.temples.forEach(temple => {
            createCard(temple.name, temple.imageUrl, temple.description);
        });
    }

    // COUNTRIES
    else if (keyword.includes("country")) {
        travelData.countries.forEach(country => {
            country.cities.forEach(city => {
                createCard(city.name, city.imageUrl, city.description);
            });
        });
    }
}

// Clear results
function clearResults() {
    document.getElementById("results").innerHTML = "";
    document.getElementById("searchInput").value = "";
}

// Card creator (reusable)
function createCard(title, imageUrl, description) {
    const results = document.getElementById("results");
  
    const card = document.createElement("div");
    card.className = "card";
  
    card.innerHTML = `
      <img src="${imageUrl}">
      <div class="card-content">
        <h3>${title}</h3>
        <p>${description}</p>
        <button>Visit</button>
      </div>
    `;
  
    results.appendChild(card);
  }
  
