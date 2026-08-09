# GitHub Profile Finder

GitHub Profile Finder is a simple web application that allows users to search for any GitHub user by entering their username. It uses the GitHub API to fetch and display profile information such as repositories, followers, following, profile picture, location, and bio.

## Features

- Search GitHub users by username
- Fetch user data using the GitHub REST API
- Display GitHub profile picture
- Show total public repositories
- Show followers and following count
- Display user's location and bio
- Direct link to the user's GitHub profile
- Username validation before searching
- Shows an error message when the user is not found
- Displays "Searching..." while fetching data
- Responsive and simple user interface

## Technologies Used

- HTML5
- CSS3
- JavaScript
- GitHub REST API

## How It Works

1. Enter a valid GitHub username in the search box.
2. Click on the **Search** button.
3. JavaScript validates the username.
4. The application sends a request to the GitHub API.
5. The user's profile data is fetched and displayed on the page.
6. If the username does not exist, an error message is displayed.

## GitHub API

This project uses the GitHub REST API to fetch public user information.

API endpoint:

`https://api.github.com/users/{username}`

## Project Structure

```text
GitHub-Profile-Finder/
│
├── index.html
├── style.css
├── script.js
└── README.md
