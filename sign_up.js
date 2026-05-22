// Get form element
const signupForm = document.getElementById("signupForm")

// Get all input fields
const fullName = document.getElementById("fullName")
const studentNumber = document.getElementById("studentNumber")
const campus = document.getElementById("campus")
const email = document.getElementById("email")
const password = document.getElementById("password")
const conpassword = document.getElementById("conpassword")
const bio = document.getElementById("bio")
const interest = document.getElementById("interest")

// Show error message on a field
function showError(input, message){
    const errorField = document.getElementById(input.id + "Error")
    errorField.textContent = message
    input.classList.add("input-error")
    input.classList.remove("input-valid")
}

// Show success state on a field
function showSuccess(input){
    const errorField = document.getElementById(input.id + "Error")
    errorField.textContent = ""
    input.classList.remove("input-error")
    input.classList.add("input-valid")
}

// Check if email format is valid
function isValidEmail(emailValue){
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailPattern.test(emailValue)
}

// Validate full name field
function validateName(){
    if(fullName.value.trim() === ""){
        showError(fullName, "Please enter your full name")
        return false
    }
    showSuccess(fullName)
    return true
}

// Validate student number field
function validateStudentNumber(){
    if(studentNumber.value.trim() === ""){
        showError(studentNumber, "Please enter your student number")
        return false
    }
    else if(isNaN(studentNumber.value)){
        showError(studentNumber, "Student number must be numeric")
        return false
    }
    showSuccess(studentNumber)
    return true
}

// Validate campus selection
function validateCampus(){
    if(campus.value.trim() === ""){
        showError(campus, "Campus type is required")
        return false
    }
    showSuccess(campus)
    return true
}

// Validate email field
function validateEmail(){
    if(email.value.trim() === ""){
        showError(email, "Please enter your email address")
        return false
    }
    else if(!isValidEmail(email.value.trim())){
        showError(email, "Please enter a valid email address")
        return false
    }
    showSuccess(email)
    return true
}

// Validate password field
function validatePassword(){
    if(password.value.trim() === ""){
        showError(password, "Please enter your password")
        return false
    }
    else if(password.value.length < 8){
        showError(password, "Password must be at least 8 characters")
        return false
    }
    showSuccess(password)
    return true
}

// Validate confirm password field
function validateConfirmPassword(){
    if(conpassword.value.trim() === ""){
        showError(conpassword, "Please confirm your password")
        return false
    }
    else if(password.value !== conpassword.value){
        showError(conpassword, "Passwords do not match")
        return false
    }
    showSuccess(conpassword)
    return true
}

// Validate bio field
function validateBio(){
    if(bio.value.trim() === ""){
        showError(bio, "Please enter your short bio")
        return false
    }
    showSuccess(bio)
    return true
}

// Validate interests field
function validateInterest(){
    if(interest.value.trim() === ""){
        showError(interest, "Please enter your interests")
        return false
    }
    showSuccess(interest)
    return true
}

// Real-time validation as user types
fullName.addEventListener("input", validateName)
studentNumber.addEventListener("input", validateStudentNumber)
campus.addEventListener("change", validateCampus)
email.addEventListener("input", validateEmail)
password.addEventListener("input", validatePassword)
conpassword.addEventListener("input", validateConfirmPassword)
bio.addEventListener("input", validateBio)
interest.addEventListener("input", validateInterest)

// Handle form submission
signupForm.addEventListener("submit", function(event){
    event.preventDefault()

    // Run all validations before saving
    let valid =
        validateName() &&
        validateStudentNumber() &&
        validateCampus() &&
        validateEmail() &&
        validatePassword() &&
        validateConfirmPassword() &&
        validateBio() &&
        validateInterest()

    if(valid){

        // Build user object from form values
        const user = {
            fullName: fullName.value,
            studentNumber: studentNumber.value,
            campus: campus.options[campus.selectedIndex].text,
            email: email.value,
            password: password.value,
            bio: bio.value,
            interest: interest.value
        }

        // Save user to localStorage
        localStorage.setItem("user", JSON.stringify(user))
        localStorage.setItem("email", email.value)
        localStorage.setItem("password", password.value)

        // Redirect to profile page
        window.location.href = "profile.html"
    }
})

// Live preview - update name as user types
$("#fullName").on("input", function(){
    $("#previewName").text($(this).val() || "Your Name")
})

// Live preview - update student number
$("#studentNumber").on("input", function(){
    $("#previewStudent").text($(this).val() || "Student Number")
})

// Live preview - update campus on selection
$("#campus").on("change", function(){
    $("#previewCampus").text($("#campus option:selected").text() || "Campus")
})

// Live preview - update email
$("#email").on("input", function(){
    $("#previewEmail").text($(this).val() || "Email Address")
})

// Live preview - update bio
$("#bio").on("input", function(){
    $("#previewBio").text($(this).val() || "Short Bio")
})

// Live preview - update interests
$("#interest").on("input", function(){
    $("#previewInterest").text($(this).val() || "Interests")
})