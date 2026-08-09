document.addEventListener("DOMContentLoaded", function() {
    const searchBtn = document.getElementById("search-btn");
    const userInput = document.getElementById("user-input");
    const statsContainer = document.querySelector(".stats-container");
    const easyprogressCircle = document.querySelector(".easy-progress");
    const mediumprogressCircle = document.querySelector(".medium-progress");
    const hardprogressCircle = document.querySelector(".hard-progress");
    // why use quertSelector instead of getElementById? because the class name is used for multiple elements, while the id is unique to a single element.
    const easyLabel = document.getElementById("easy-label");
     const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");
    const statsCardContainer = document.querySelector(".stats-card");

    function validateUsername (username) {
        if (username.trim() === "") {
            alert("Please enter a username");
            return false;
        }
        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        const isValid = regex.test(username);
        if (!isValid) {
            alert("Invalid username. Please enter a valid username.");
        }
        // what does it means::regrix means regular expression, which is a pattern used to match character combinations in strings. In this case, the regex checks if the username contains only letters (both uppercase and lowercase), numbers, underscores, or hyphens, and has a length between 1 and 15 characters.
        return isValid;
    }
       async function fetchUserData(username) {
    try {
        searchBtn.textContent = "Searching...";
        searchBtn.disabled = true;

        const response = await fetch(`https://api.github.com/users/${username}`);

        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();

        console.log(data);

        // Progress Circle me data
        easyLabel.textContent = data.public_repos;
        mediumLabel.textContent = data.followers;
        hardLabel.textContent = data.following;

        // Stats Card
        statsCardContainer.innerHTML = `
            <div class="card">
                <img src="${data.avatar_url}" width="100" style="border-radius:50%;margin-bottom:10px;">
                <h2>${data.name || data.login}</h2>
                <p><b>Username:</b> ${data.login}</p>
                <p><b>Public Repositories:</b> ${data.public_repos}</p>
                <p><b>Followers:</b> ${data.followers}</p>
                <p><b>Following:</b> ${data.following}</p>
                <p><b>Location:</b> ${data.location || "Not Available"}</p>
                <p><b>Bio:</b> ${data.bio || "No Bio Available"}</p>
                <a href="${data.html_url}" target="_blank">View GitHub Profile</a>
            </div>
        `;
    }
    catch (error) {
        statsCardContainer.innerHTML = `<h3>${error.message}</h3>`;
    }
    finally {
        searchBtn.textContent = "Search";
        searchBtn.disabled = false;
    }
}
        searchBtn.addEventListener('click', function() {
            const username = userInput .value;
            console.log("Username", username);
            if(validateUsername(username)) {
                fetchUserData(username);
            }
        })

})






