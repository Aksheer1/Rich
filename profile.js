// Get user data from localStorage
const user = JSON.parse(localStorage.getItem("user"))

// If user exists load their data onto the page
if(user){

    // Set profile details
    document.getElementById("profileName").textContent = user.fullName
    document.getElementById("profileBio").textContent = user.bio
    document.getElementById("profileStudent").textContent = user.studentNumber
    document.getElementById("profileCampus").textContent = user.campus
    document.getElementById("profileEmail").textContent = user.email

    // Build interest tags
    const interestsBox = document.getElementById("profileInterests")
    interestsBox.innerHTML = ""

    const interests = user.interest.split(",")

    interests.forEach(function(item){
        const tag = document.createElement("span")
        tag.textContent = item.trim()
        interestsBox.appendChild(tag)
    })

    // Load saved profile picture if it exists
    const savedPic = localStorage.getItem("profilePic")
    if(savedPic){
        document.getElementById("profilePicPreview").src = savedPic
        document.getElementById("profilePicPreview").style.display = "block"
        document.getElementById("avatarIcon").style.display = "none"
    }

}
else{
    // No user found redirect to signup
    alert("No profile found. Please sign up first.")
    window.location.href = "signup.html"
}

// Handle profile picture upload
document.getElementById("profilePicInput").addEventListener("change", function(){

    const file = this.files[0]

    if(file){
        const reader = new FileReader()

        reader.onload = function(e){
            // Show the uploaded image
            document.getElementById("profilePicPreview").src = e.target.result
            document.getElementById("profilePicPreview").style.display = "block"
            document.getElementById("avatarIcon").style.display = "none"

            // Save to localStorage
            localStorage.setItem("profilePic", e.target.result)
        }

        reader.readAsDataURL(file)
    }
})

// Slide toggle for details card
$("#toggleDetails").click(function(){
    $(".details-card").slideToggle()
})

// Fade in cards on load
$(".main-profile-card").hide().fadeIn(800)
$(".interest-card").hide().fadeIn(1000)
$(".action-card").hide().fadeIn(1200)

// Edit button redirects to signup
$(".edit-btn").click(function(){
    window.location.href = "signup.html"
})