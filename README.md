# Digital Clock, Stopwatch, and Timer

A sleek, modern, and multi-functional timekeeping web application built with vanilla HTML, CSS, and JavaScript. This project provides a digital clock, a stopwatch with lap functionality, and a countdown timer, all wrapped in a stylish dark-themed user interface.


## Features

*   **Three Modes in One:**
    *   **Digital Clock:** Displays the current time and date in a clean, readable format.
    *   **Stopwatch:** Accurately measures elapsed time with millisecond precision. Includes a "Lap" feature to record split times.
    *   **Timer:** Set a countdown from a specific duration (hours, minutes, seconds). An alert notifies you when the time is up.
*   **Sleek Dark UI:** A modern, futuristic dark theme that is easy on the eyes.
*   **Responsive Design:** The layout adapts smoothly to different screen sizes, from desktops to mobile devices.
*   **Intuitive Controls:** Clearly labeled buttons for starting, stopping, resetting, and switching between modes.
*   **Dynamic Interface:** UI elements like buttons and input fields appear and disappear contextually based on the selected mode and its state.
*   **No Dependencies:** Built purely with vanilla HTML, CSS, and JavaScript. No frameworks or libraries are needed.

## Project Structure

```
digital_clock/
├── index.html      # The main HTML file for the structure of the app
├── style.css       # All styles for the application
└── script.js       # The core JavaScript logic for all functionality
```

## How to Use

1.  **Clone the repository or download the files:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd digital_clock
    ```
3.  **Open `index.html` in your web browser.**

    That's it! You can now use the application.

### Operating the Application

*   **Mode Selection:** Use the buttons at the top ("Clock", "Stopwatch", "Timer") to switch between the different functions. The active mode is highlighted.
*   **Clock:** This is the default mode. It displays the current time and date automatically.
*   **Stopwatch:**
    *   Click `Start` to begin timing. The button will change to `Stop`.
    *   Click `Stop` to pause the stopwatch. The button will change back to `Start`.
    *   Click `Lap` while the stopwatch is running to record the current time without stopping it. Laps are displayed below the controls.
    *   Click `Reset` to clear the stopwatch time and all recorded laps.
*   **Timer:**
    *   Use the input fields to set the desired hours, minutes, and seconds for the countdown.
    *   Click `Set Timer` to confirm the duration.
    *   Click `Start` to begin the countdown.
    *   Click `Stop` to pause the timer.
    *   Click `Reset` to clear the timer and show the input fields again.

## Code Overview

### `script.js`

The JavaScript is organized to manage the state and UI for each mode.

*   **State Management:** Variables like `currentMode`, `stopwatchInterval`, `timerInterval`, `stopwatchTime`, and `timerTime` track the application's current state.
*   **DOM Manipulation:** Elements are selected at the start, and their visibility and content are updated dynamically based on user interaction and mode changes.
*   **Event Listeners:** Event listeners are attached to all buttons to trigger the corresponding functions (`start`, `stop`, `reset`, `switchMode`, etc.).
*   **Time Formatting:** A `formatTime()` utility function is used to convert milliseconds into a readable `HH:MM:SS.ms` or `MM:SS.ms` string, ensuring a consistent display across the stopwatch and timer.
*   **Intervals:** `setInterval` is used to update the clock every second and the stopwatch/timer every 10 milliseconds for higher precision. `clearInterval` is used to stop them.

### `style.css`

The CSS uses modern techniques like Flexbox for layout, `rgba` for translucent colors, and `box-shadow` for depth. The `.hidden` utility class is crucial for the JavaScript logic to show and hide elements. The design is responsive using a media query for smaller screen sizes.


