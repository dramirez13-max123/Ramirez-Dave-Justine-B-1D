function postAnnouncement() {
    // Get the value from input
    var message = document.getElementById("messageInput").value;

    // Check if empty (optional but good)
    if (message === "") {
        alert("Please type an announcement first!");
        return;
    }

    // Display the message
    document.getElementById("outputBox").innerText = message;
}