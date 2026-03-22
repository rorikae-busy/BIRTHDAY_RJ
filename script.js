// Detect SPACE key
document.addEventListener("keydown", function(event) {
    if (event.code === "Space") {
        window.location.href = "password_page.html";
    }
});

// Detect mouse click
document.addEventListener("click", function() {
    window.location.href = "password_page.html";
});

// Function to update date and time
function updateClock(){

    const now = new Date();

    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

    const month = months[now.getMonth()];
    const day = now.getDate();

    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();

    hour = String(hour).padStart(2,'0');
    minute = String(minute).padStart(2,'0');
    second = String(second).padStart(2,'0');

    document.getElementById("date").textContent = `${month} ${day}`;
    document.getElementById("hour").textContent = hour;
    document.getElementById("minute").textContent = minute;
    document.getElementById("second").textContent = second;

}

setInterval(updateClock,1000);
updateClock();

