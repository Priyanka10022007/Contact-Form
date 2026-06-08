const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("messageError").textContent = "";
    document.getElementById("successMessage").textContent = "";

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let isValid = true;

    if (name === "") {
        document.getElementById("nameError").textContent =
            "Name is required";
        isValid = false;
    }

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.getElementById("emailError").textContent =
            "Email is required";
        isValid = false;
    }
    else if (!emailRegex.test(email)) {
        document.getElementById("emailError").textContent =
            "Enter a valid email address";
        isValid = false;
    }

    if (message === "") {
        document.getElementById("messageError").textContent =
            "Message is required";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("successMessage").textContent =
            "Form submitted successfully!";
        form.reset();
    }

});