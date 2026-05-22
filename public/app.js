const loadBtn = document.getElementById("loadBtn");
const listingsContainer = document.getElementById("listings");

loadBtn.addEventListener("click", async () => {

    const response = await fetch("/api/listings");

    const listings = await response.json();

    listingsContainer.innerHTML = "";

    listings.forEach((listing) => {

        const li = document.createElement("li");

        li.textContent =
            `${listing.title} | Portions: ${listing.portions_available}`;

        listingsContainer.appendChild(li);
    });
});