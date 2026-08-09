# Weather App 🌤️
--------------------

A simple and responsive weather application built using HTML, CSS and JavaScript. 
It allows users to search for the current weather of a city and also provides 
weather information based on the user's current location.

## Features
---------------
- Search weather by city name
- Automatically detects the user's current location
- Displays current temperature in Celsius
- Displays weather condition
- Displays humidity
- Displays wind speed
- Displays local time of the selected location
- Displays the weather condition icon
- Changes the background image according to the weather condition
- Handles empty city input
- Handles invalid city or weather API errors
- Uses browser geolocation to get the user's current location

## Weather Condition
------------------------
The background changes according to the current weather condition:

- Sunny / Clear
- Cloudy
- Rain
- Snow
- Other weather conditions

## Technologies Used
-----------------------
- HTML
- CSS
- JavaScript
- Weather API
- Browser Geolocation API
- Fetch API

## API Used
--------------
This project uses Weather API to fetch current weather information.

The application retrieves weather data such as:

- Temperature
- Humidity
- Wind speed
- Weather condition
- Weather icon
- Local time
- Location and country

## How It Works
--------------------
  ### Search by City

1. Enter a city name in the search box.
2. Click the search button.
3. The application sends a request to WeatherAPI.
4. The weather information is displayed on the page.
5. The background changes according to the weather condition.

  ### Current Location

When the application is opened, it requests location permission from the browser.

If permission is granted:

1. The browser gets the user's latitude and longitude.
2. These coordinates are sent to WeatherAPI.
3. The current location's weather information is displayed automatically.

## Error Handling
-----------------------
The application handles:

- Empty city input
- Invalid city names
- Weather API errors
- Location permission denial
- Unsupported browser geolocation

## Project Purpose
-----------------------
I created this project to practice JavaScript and learn how to work with 
APIs, asynchronous functions, Fetch API, browser geolocation and dynamic 
content updates.

##Author
-------------
Sania

## Author

Sania
