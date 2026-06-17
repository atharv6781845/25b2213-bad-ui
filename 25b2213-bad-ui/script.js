// Initializes the current volume 
let currentVolume = (50 + Math.random()).toFixed(Math.round(Math.random() * 5));

// Displays the current volume and a comedy warning message based on the volume level
function displayCurrentVolume() {
    let warning = currentVolume > 80 ? "ONLY GOD CAN SAVE YOUR EARS!" : "TOO LOW VOLUME FOR A SIGMA?";
    alert(`Current Volume is ${currentVolume} %.\n${warning}\nClick Adjust button and pray for it to adjust correctly!`);
}

// Function is randomly adjusting volume to create a bad experience (It makes it hilarious!)
function adjustVolume() {
    let adjustedVolume = (Math.random()*100).toFixed(Math.round(Math.random()*5));
    currentVolume = adjustedVolume;
    alert(`Volume set to ${adjustedVolume} %`);
}


