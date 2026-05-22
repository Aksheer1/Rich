// Get form elements
const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const eyeIcon = document.getElementById("eyeIcon");
const loginError = document.getElementById("loginError");

// Show error message on a field
function showError(input, message){
    const errorField = document.getElementById(input.id + "Error");
    errorField.textContent = message;
    input.classList.add("input-error");
    input.classList.remove("input-valid");
}

// Show success state on a field
function showSuccess(input){
    const errorField = document.getElementById(input.id + "Error");
    errorField.textContent = "";
    input.classList.remove("input-error");
    input.classList.add("input-valid");
}

// Check if email format is valid
function isValidEmail(emailValue){
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(emailValue);
}

// Handle form submission
loginForm.addEventListener("submit", function(event){
    event.preventDefault();

    let valid = true;

    // Validate email field
    if(email.value.trim() === ""){
        showError(email, "Email is required");
        valid = false;
    }
    else if(!isValidEmail(email.value.trim())){
        showError(email, "Enter a valid email");
        valid = false;
    }
    else{
        showSuccess(email);
    }

    // Validate password field
    if(password.value.trim() === ""){
        showError(password, "Password is required");
        valid = false;
    }
    else{
        showSuccess(password);
    }

    // If both fields valid attempt login
    if(valid){
        login();
    }
});

// Check credentials against localStorage
function login(){

    let savedEmail = localStorage.getItem("email");
    let savedPassword = localStorage.getItem("password");

    // No account found
    if(savedEmail === null || savedPassword === null){
        loginError.textContent = "No account found. Please sign up first.";
        return;
    }

    // Credentials match redirect to feed
    if(email.value === savedEmail && password.value === savedPassword){
        loginError.textContent = "";
        window.location.href = "feed.html";
    }
    else{
        // Wrong email or password
        loginError.textContent = "Invalid email or password. Please try again.";
    }
}

// Toggle password visibility
eyeIcon.addEventListener("click", function(){

    if(password.type === "password"){
        password.type = "text";
        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");
    }
    else{
        password.type = "password";
        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");
    }

});