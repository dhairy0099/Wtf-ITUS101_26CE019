
document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let valid = true;

    // Get input values and remove extra spaces
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let dob = document.getElementById("dob").value;
    let blood = document.getElementById("blood").value;
    let department = document.getElementById("department").value;
    let appointment = document.getElementById("appointment").value;
    let address = document.getElementById("address").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let file = document.getElementById("file").files[0];

    // Regular Expressions
    let namePattern = /^[A-Za-z ]{3,40}$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let mobilePattern = /^[6-9][0-9]{9}$/;
    let passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z0-9@$!%*?&]{8,}$/;

    // Clear previous error messages
    let errors = document.querySelectorAll("small");

    errors.forEach(function(error) {
        error.innerHTML = "";
    });

    document.getElementById("success").innerHTML = "";

    // Name validation
    if (!namePattern.test(name)) {
        document.getElementById("nameError").innerHTML =
            "Enter a valid name (3-40 letters).";
        valid = false;
    }

    // Email validation
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML =
            "Enter a valid email address.";
        valid = false;
    }

    // Mobile validation
    if (!mobilePattern.test(mobile)) {
        document.getElementById("mobileError").innerHTML =
            "Enter a valid 10 digit mobile number.";
        valid = false;
    }

    // Date of birth validation
    if (dob === "" || new Date(dob) >= new Date(new Date().toDateString())) {
        document.getElementById("dobError").innerHTML =
            "Enter a valid date of birth.";
        valid = false;
    }

    // Gender validation
    let gender = document.querySelector('input[name="gender"]:checked');

    if (!gender) {
        document.getElementById("genderError").innerHTML =
            "Please select your gender.";
        valid = false;
    }

    // Blood group validation
    if (blood === "") {
        document.getElementById("bloodError").innerHTML =
            "Please select your blood group.";
        valid = false;
    }

    // Department validation
    if (department === "") {
        document.getElementById("departmentError").innerHTML =
            "Please select a department.";
        valid = false;
    }

    // Appointment validation
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    if (appointment === "" ||
        new Date(appointment + "T00:00:00") < today) {

        document.getElementById("appointmentError").innerHTML =
            "Select today or a future appointment date.";
        valid = false;
    }

    // Address validation
    if (address.length < 10) {
        document.getElementById("addressError").innerHTML =
            "Address must contain at least 10 characters.";
        valid = false;
    }

    // Password validation
    if (!passwordPattern.test(password)) {
        document.getElementById("passwordError").innerHTML =
            "Password needs 8 characters, uppercase, lowercase, number and special character.";
        valid = false;
    }

    // Confirm password
    if (password !== confirmPassword || confirmPassword === "") {
        document.getElementById("confirmError").innerHTML =
            "Passwords do not match.";
        valid = false;
    }

    // File validation
    if (file && (file.type !== "application/pdf" ||
        file.size > 2 * 1024 * 1024)) {

        document.getElementById("fileError").innerHTML =
            "Upload a PDF file smaller than 2 MB.";
        valid = false;
    }

    // Terms validation
    if (!document.getElementById("terms").checked) {
        document.getElementById("termsError").innerHTML =
            "Please accept the terms and conditions.";
        valid = false;
    }

    // Final result
    if (valid) {
        document.getElementById("success").innerHTML =
            "Registration Successful! Welcome to CityCare Hospital.";

        document.getElementById("registrationForm").reset();
    }

});
