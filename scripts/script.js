// Display current time in milliseconds
function updateTime() {
  const timeEl = document.getElementById('user-time');
  timeEl.textContent = Date.now();
}

// Initial load
updateTime();

// Optional: update every second
setInterval(updateTime, 1000);
