const message = `Happy Birthday to my beautiful Astha! You make every single day brighter, and I am so incredibly lucky to have you by my side. Your laughter is my favorite sound, and your smile is my daily inspiration. Loving you is the easiest and most natural thing I have ever done.On your special day, I want to remind you how deeply appreciated you are. Thank you for filling my life with endless warmth, kindness, and unforgettable moments. You deserve a year ahead filled with immense joy, peace, and the fulfillment of all your biggest dreams. I promise to keep supporting you, cheering for you, and loving you through every single step of our journey together.I hope today brings you the exact same boundless happiness that you bring into my heart every single day. Cheers to celebrating you, my love, today and always!With all my love,Vikash`;

let i = 0;
const speed = 50; // Speed of typing in milliseconds

function typeWriter() {
    if (i < message.length) {
        document.getElementById("typed-text").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    } else {
        // Show signature and button after typing ends
        document.getElementById("signature").classList.add("show-signature");
    }
}

// Start typing when page loads
window.onload = typeWriter;

// Browsers require a click to play audio. 
    // Since she clicked the "Save" button to get here, 
    // we play the music as soon as she interacts with this page.
    window.addEventListener('click', () => {
        const audio = document.getElementById('page2-audio');
        audio.play();
    }, { once: true });