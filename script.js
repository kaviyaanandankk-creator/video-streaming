<h1>Hello!</h1>
// Search Videos
function searchVideos() {
    let input = document.getElementById("searchInput");
    let filter = input.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        let title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(filter)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Upload Validation
function validateUpload() {
    let file = document.getElementById("videoFile");

    if (file.files.length === 0) {
        alert("Please select a video!");
        return false;
    }

    let filename = file.files[0].name.toLowerCase();

    if (!filename.endsWith(".mp4") &&
        !filename.endsWith(".webm") &&
        !filename.endsWith(".ogg")) {
        alert("Only MP4, WEBM and OGG videos are allowed!");
        return false;
    }

    alert("Video is ready to upload!");
    return true;
}

// Welcome Message
function welcomeMessage() {
    console.log("Welcome to Video Streaming Platform!");
}

welcomeMessage();
