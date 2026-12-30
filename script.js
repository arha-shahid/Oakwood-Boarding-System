// Welcome Message
alert("Welcome to Oakwood Boarding Institute!");
// Button Click Event
function showMessage() {
    alert("Welcome to Oakwood! We are happy to have you here.");
}
// Change Text
function changeText() {
    document.getElementById("demo").innerHTML =
    "Your Home Away From Home!";
}
function validateForm() {

    let name = document.getElementById("studentName").value;
    let age = document.getElementById("studentAge").value;
    let phone = document.getElementById("parentPhone").value;
    let password = document.getElementById("admissionPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (name.trim() === "") {
        alert("Please enter student name.");
        return false;
    }

    if (age < 8 || age > 18) {
        alert("Age must be between 8 and 18.");
        return false;
    }

    if (!/^03[0-9]{9}$/.test(phone)) {
        alert("Please enter a valid Pakistani phone number.");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return false;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return false;
    }

    alert("Admission form submitted successfully!");
    return false;
}
// Hostel Selection
function showHostel() {
    let selectedHostel = document.querySelector(
        'input[name="hostel"]:checked'
    ).value;

    document.getElementById("hostelMessage").textContent =
        "You have selected " + selectedHostel + ".";
}
