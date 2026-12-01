
/* North Star Bakery - Contact Form Validation */

const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("customer-name");
const emailInput = document.getElementById("customer-email");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");

function validateForm(event) {
    event.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";

    let isValid = true;

    // Check the customer's name
    if (nameInput.value.trim().length < 2) {
        nameError.textContent = "Please enter your full name.";
        isValid = false;
    }

    // Check the email address
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Check the form's other required fields
    if (!contactForm.reportValidity()) {
        return;
    }

    alert("Your information looks good! This is a demo, so no request was sent.");
}

contactForm.addEventListener("submit", validateForm);
