// Load saved bookings when page loads
window.onload = function() {
    for (let i = 1; i <= 14; i++) {
        let saved = localStorage.getItem('slot' + i);
        if (saved) {
            document.getElementById('slot' + i).innerHTML = saved;
            // Change button text to "Cancel"
            let button = document.querySelector(`button[onclick="bookSlot('slot${i}')"]`);
            if (button) {
                button.textContent = "Cancel";
                button.style.background = "#e74c3c";
            }
        }
    }
}

function bookSlot(slotId) {
    let span = document.getElementById(slotId);
    let button = document.querySelector(`button[onclick="bookSlot('${slotId}')"]`);
    
    // Check if slot is already booked
    if (span.innerHTML !== "") {
        // Cancel the booking
        if (confirm("Do you want to cancel this tutoring slot?")) {
            span.innerHTML = "";
            localStorage.removeItem(slotId);
            button.textContent = "Sign Up to Tutor";
            button.style.background = "#2d5959";
        }
    } else {
        // Book the slot
        let name = prompt("Enter your name (tutor):");
        if (name) {
            let bookingText = "✓ " + name;
            span.innerHTML = bookingText;
            localStorage.setItem(slotId, bookingText);
            button.textContent = "Cancel";
            button.style.background = "#e74c3c";
        }
    }
}