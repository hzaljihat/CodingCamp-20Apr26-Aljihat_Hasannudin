# Productivity Dashboard

A clean, minimal productivity dashboard built with vanilla HTML, CSS, and JavaScript. Track your time, manage tasks, and access your favorite links all in one place.

## Features

### Core Features
- **Dynamic Greeting**: Shows current time, date, and personalized greeting based on time of day
- **Focus Timer**: 25-minute Pomodoro timer with start, stop, and reset controls
- **To-Do List**: Add, edit, mark complete, and delete tasks with Local Storage persistence
- **Quick Links**: Save and access your favorite websites quickly

### Enhanced Features
- **Light/Dark Mode**: Toggle between light and dark themes
- **Custom Name**: Personalize your greeting with your name
- **Custom Pomodoro Time**: Adjust timer duration (1-60 minutes)
- **Duplicate Prevention**: Prevents adding duplicate tasks to your to-do list

## Technology Stack

- HTML5 for structure
- Tailwind CSS v4 (via CDN) for styling
- Vanilla JavaScript (ES6+)
- Local Storage API for data persistence

## Project Structure

```
productivity-dashboard/
├── js/
│   └── app.js             # Single JavaScript file with all functionality
├── index.html             # Main HTML file (includes Tailwind CSS via CDN)
└── README.md              # This file
```

## Getting Started

### Local Development

1. Clone this repository
2. Open `index.html` in your web browser
3. That's it! No build process or dependencies required

### GitHub Pages Deployment

1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Select the branch (usually `main`) and root folder
4. Click Save
5. Your site will be live at `https://hzaljihat.github.io/CodingCamp-20Apr26-Aljihat_Hasannudin/`

## Usage

### Settings
Click the ⚙️ icon in the top-right to access:
- Your Name: Personalize the greeting
- Pomodoro Time: Adjust timer duration (1-60 minutes)
- Dark Mode: Toggle between light and dark themes

### Focus Timer
1. Click "Start" to begin a focus session
2. Click "Stop" to pause the timer
3. Click "Reset" to return to the initial time
4. An alert will notify you when the session is complete

### To-Do List
1. Type a task in the input field
2. Click "Add" or press Enter
3. Check the checkbox to mark tasks as complete
4. Click "Edit" to modify a task
5. Click "Delete" to remove a task
6. Duplicate tasks are automatically prevented

### Quick Links
1. Enter a link name and URL
2. Click "Add Link"
3. Click any link to open it in a new tab
4. Hover over a link and click × to delete it

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Data Storage

All data is stored locally in your browser using the Local Storage API:
- To-do tasks
- Quick links
- User preferences (name, timer duration, theme)

No data is sent to any server. Your information stays on your device.

## License

This project is open source and available for personal and educational use.
