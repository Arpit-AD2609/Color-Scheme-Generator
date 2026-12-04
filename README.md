
# Color Scheme Generator

An interactive web application that generates color palettes based on a selected seed color and color scheme using The Color API.

Built with vanilla JavaScript, HTML, and CSS, the application allows users to explore color combinations and instantly copy HEX codes to their clipboard.

## Live Demo

[Try the Color Scheme Generator](https://arpit-ad2609.github.io/Color-Scheme-Generator/)

## Features

- Interactive color picker
- Eight different color scheme modes
- Dynamic generation of five displayed colors
- Real-time UI updates after API responses
- Click-to-copy HEX codes
- Clean and minimal user interface
- No external frameworks or dependencies

## Supported Color Schemes

- Monochrome
- Monochrome Dark
- Monochrome Light
- Analogic
- Complement
- Analogic Complement
- Triad
- Quad

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| JavaScript | Application logic and DOM manipulation |
| Fetch API | HTTP requests and API communication |
| The Color API | Color scheme generation |
| Clipboard API | Copying HEX codes |

## How It Works

1. Select a seed color using the color picker.
2. Choose a color scheme from the dropdown menu.
3. Click the "Get Color Scheme" button.
4. The application sends a GET request to The Color API.
5. The returned JSON response is processed using JavaScript.
6. The color palette and corresponding HEX codes are dynamically updated.
7. Click any displayed HEX code to copy it to your clipboard.

## API Integration

The application uses The Color API to generate color combinations.

Example API request:

`https://www.thecolorapi.com/scheme?hex=0047AB&mode=monochrome&count=5`

### Query Parameters

| Parameter | Description |
|-----------|-------------|
| hex | Seed color without the # symbol |
| mode | Selected color scheme |
| count | Number of colors requested |

API documentation: [The Color API](https://www.thecolorapi.com/docs)

## Project Structure

    Color-Scheme-Generator/
    ├── index.html
    ├── index.css
    ├── index.js
    └── README.md

## Getting Started

Clone the repository:

    git clone https://github.com/Arpit-AD2609/Color-Scheme-Generator.git

Navigate to the project directory:

    cd Color-Scheme-Generator

Open the project using VS Code and launch index.html using Live Server or another local web server.

An internet connection is required to retrieve color schemes from the API.

## Concepts Implemented

- REST API integration
- HTTP GET requests
- URL query parameters
- Asynchronous JavaScript
- Promises and promise chaining
- JSON response handling
- Template literals
- DOM manipulation
- Dynamic CSS styling
- Event listeners
- Arrays and loops
- Clipboard API

## Future Improvements

- Dark mode support
- Customizable palette size
- Copy confirmation notification
- Save favorite color palettes
- Export palettes as CSS variables
- API error handling and loading indicators


## Author

**Arpit Devashetti**

[GitHub Profile](https://github.com/Arpit-AD2609)
