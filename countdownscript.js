document.addEventListener('DOMContentLoaded', function() {
    const weddingDateInput = document.querySelector('#wedding-date');
    const daysCountdown = document.querySelector('#days');
    const hoursCountdown = document.querySelector('#hours');
    const minutesCountdown = document.querySelector('#minutes');
    const secondsCountdown = document.querySelector('#seconds');

    // 1. Setup the Event Date (June 6th)
    // Note: Months are 0-indexed in JS. January is 0, June is 5.
    let currentTime = new Date();
    let yearOfTheEvent = currentTime.getFullYear();
    let eventDate = new Date(yearOfTheEvent, 5, 6); 
    // If the date has already passed this year, move to next year
    if (currentTime > eventDate) {
        yearOfTheEvent += 1;
        eventDate = new Date(yearOfTheEvent, 5, 6);
    }

    // Set the input value to the target date
    weddingDateInput.value = eventDate.toISOString().split('T')[0];

    function updateCountdown() {
        const now = new Date().getTime();
        const target = new Date(weddingDateInput.value).getTime();
        const difference = target - now;

        if (difference <= 0) {
            // Stop timer if date is reached
            return;
        }

        // Time calculations
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        // Update DOM
        daysCountdown.innerText = days;
        hoursCountdown.innerText = hours;
        minutesCountdown.innerText = minutes;
        secondsCountdown.innerText = seconds;
    }

    // Run every second
    setInterval(updateCountdown, 1000);
    updateCountdown(); 
});