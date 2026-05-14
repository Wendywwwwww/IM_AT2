/* Maps essential HTML components into JavaScript variables for dynamic manipulation. */
/* By capturing the video element, custom button nodes, and progress containers through their unique IDs, the script establishes a bridge between the static document structure and the functional logic required for user interaction.*/
const video = document.getElementById("custom-video-player");
const playerContainer = document.getElementById("player-container");
const playPauseButton = document.getElementById("play-pause-btn");
const playPauseImg = document.getElementById("play-pause-img");
const rewindBtn = document.getElementById("rewind-btn");
const forwardBtn = document.getElementById("forward-btn");
const muteBtn = document.getElementById("mute-btn");
const muteImg = document.getElementById("mute-img");
const volumeSlider = document.getElementById("volume-slider");
const fullscreenBtn = document.getElementById("fullscreen-btn");
const progressContainer = document.getElementById("progress-container");
const progressBar = document.getElementById("progress-bar-fill");

/* Governs the primary media state by checking the 'paused' and 'ended' properties. */
/* This function ensures that clicking the main button correctly triggers either the .play() or .pause() method, while simultaneously updating the visual icon source to provide immediate affordance and feedback to the user. */
function togglePlay() {
    if (video.paused || video.ended) {
        video.play();
        playPauseImg.src = "https://img.icons8.com/ios-glyphs/30/FFFFFF/pause--v1.png";
    } else {
        video.pause();
        playPauseImg.src = "https://img.icons8.com/ios-glyphs/30/FFFFFF/play--v1.png";
    }
}
playPauseButton.addEventListener("click", togglePlay);

/* Facilitates quick temporal navigation by incrementing or decrementing the 'currentTime' property of the media object by 10-second intervals. */
/* This logic enhances the user experience by allowing viewers to skip ahead or re-watch segments without manually dragging the progress bar.*/
rewindBtn.addEventListener("click", () => {
    video.currentTime -= 10;
});
forwardBtn.addEventListener("click", () => {
    video.currentTime += 10;
});

/* Listens for the 'timeupdate' event, which fires continuously during playback. */
/* By calculating the ratio between 'currentTime' and 'duration', the script translates the data into a percentage value to update the CSS width of the progress bar, providing a real-time visual representation of playback status. */
video.addEventListener("timeupdate", () => {
    const percent = (video.currentTime / video.duration) * 100;
    progressBar.style.width = percent + "%";
});

/* Enables direct interaction with the progress bar by capturing click events on the container. */
/* The script calculates the click position relative to the container's dimensions to determine the corresponding time in the video, allowing users to jump to specific points in the media seamlessly. */
/* This calculation determines the exact percentage of the timeline clicked, allowing the script to update the video's 'currentTime' and instantly synchronize the media to the user's target position.*/
progressContainer.addEventListener("click", (e) => {
    const rect = progressContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    video.currentTime = pos * video.duration;
});

/* Manages the auditory experience through the volume slider and a persistent 'lastVolume' variable. */
/* This ensures that when the user adjusts the slider, the audio level is updated instantly, and the mute status is reset to ensure the audio remains audible unless explicitly silenced by the user. */
let lastVolume = 1;
volumeSlider.addEventListener("input", (e) => {
    video.volume = parseFloat(e.target.value);
    video.muted = false;
    updateMuteIcon();
});

/* Toggles the mute state of the video and updates the volume accordingly. */
/* When the mute button is clicked, the script checks the current mute status. */
/* If unmuting, it restores the previous volume level stored in 'lastVolume'. */
/* If muting, it saves the current volume before silencing the audio. */
/* The 'updateMuteIcon' function is called to reflect the change visually, ensuring that users receive immediate feedback on their action. */
muteBtn.addEventListener("click", () => {
    video.muted = !video.muted;
    if (!video.muted) {
        video.volume = lastVolume || 1.0;
        volumeSlider.value = video.volume;
    } else {
        lastVolume = video.volume;
    }
    updateMuteIcon();
});

function updateMuteIcon() {
    if (video.muted || video.volume === 0) {
        muteImg.src = "https://img.icons8.com/ios-glyphs/30/FFFFFF/mute--v1.png";
    } else {
        muteImg.src = "https://img.icons8.com/ios-glyphs/30/FFFFFF/high-volume--v1.png";
    }
}

/* Handles the fullscreen functionality by checking the presence of 'document.fullscreenElement'. */
/* If the document is not currently in fullscreen mode, it requests fullscreen on the player container. */
/* If already in fullscreen, it exits back to normal view. */
/* The script also includes error handling to catch any issues that may arise when attempting to enter fullscreen mode, providing user feedback through an alert dialog if necessary. */
fullscreenBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
        playerContainer.requestFullscreen().catch(err => {
            alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
        });
    } else {
        document.exitFullscreen();
    }
});

/* Resets the play/pause button to the 'play' icon when the video ends, ensuring that the user interface accurately reflects the media state and provides a clear affordance for replaying the content. */
video.addEventListener("ended", () => {
    playPauseImg.src = "https://img.icons8.com/ios-glyphs/30/FFFFFF/play--v1.png";
});

/* Enhances user interaction by allowing the video element itself to serve as a toggle for play and pause states. */
/* This event listener checks if the click event's target is the video element, ensuring that clicks on controls or other elements do not trigger unintended playback changes. */
/* If user clicks/double click directly on the video, it calls the 'togglePlay'/'requestFullscreen' function, providing an intuitive and responsive user experience that aligns with common media player behavior. */
video.addEventListener("click", (e) => {
    if (e.target === video) {
        togglePlay();
    }
});

video.addEventListener("dblclick", () => {
    if (!document.fullscreenElement) {
        playerContainer.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
});
