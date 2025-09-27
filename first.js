document.addEventListener('DOMContentLoaded', function () {

    // 1. Handle "Explore Tours" Button Click
    const exploreButton = document.getElementById('one');
    if (exploreButton) {
        exploreButton.addEventListener('click', function () {
            alert("Explore our top travel destinations and book your next adventure!");
        });
    }

    // 2. Handle Form Submission
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault(); // Stop form from submitting

            // Collect values
            const name = form.querySelector('input[type="text"]').value.trim();
            const email = form.querySelector('input[type="email"]').value.trim();
            const phone = form.querySelector('input[type="tel"]').value.trim();
            const members = form.querySelector('input[type="number"]').value.trim();

            // Simple validation
            if (!name || !email || !phone || !members) {
                alert("Please fill out all required fields.");
                return;
            }

            // Optional: Check email format (simple check)
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            // All validations passed
            alert(`Thank you ${name}! Your booking request has been submitted successfully.`);

            // You can also reset the form
            form.reset();
        });
    }
});