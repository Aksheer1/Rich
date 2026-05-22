// Get user from localStorage
const user = JSON.parse(localStorage.getItem("user"))

// Get elements
const postBtn = document.getElementById("postBtn")
const postContent = document.getElementById("postContent")
const postError = document.getElementById("postError")
const feedPosts = document.getElementById("feedPosts")
const sidebarName = document.getElementById("sidebarName")
const sidebarCampus = document.getElementById("sidebarCampus")
const postCount = document.getElementById("postCount")

// Set sidebar details from localStorage
if(user){
    sidebarName.textContent = user.fullName
    sidebarCampus.textContent = user.campus
}

// Get posts from localStorage
function getPosts(){
    return JSON.parse(localStorage.getItem("posts")) || []
}

// Save posts to localStorage
function savePosts(posts){
    localStorage.setItem("posts", JSON.stringify(posts))
}

// Update post count
function updatePostCount(){
    const posts = getPosts()
    postCount.textContent = posts.length
}

// Get current date and time
function getDateTime(){
    const now = new Date()
    const date = now.toLocaleDateString()
    const time = now.toLocaleTimeString()
    return date + " " + time
}


// Show post error
function showPostError(message){
    postError.textContent = message
}

// Clear post error
function clearPostError(){
    postError.textContent = ""
}

// Like a post
function likePost(id){

    const posts = getPosts()
    const index = posts.findIndex(function(p){ return p.id === id })

    if(posts[index].liked){
        posts[index].liked = false
        posts[index].likes--
    }
    else{
        posts[index].liked = true
        posts[index].likes++
    }

    savePosts(posts)
    loadPosts()
}

// Delete a post
function deletePost(id){

    const confirmed = window.confirm("Are you sure you want to delete this post?")

    if(confirmed){
        const posts = getPosts()
        const updated = posts.filter(function(p){ return p.id !== id })
        savePosts(updated)
        $("#post-" + id).slideUp(300, function(){
            $(this).remove()
            updatePostCount()
        })
    }
}

// Display all posts
function loadPosts(){

    feedPosts.innerHTML = ""

    const posts = getPosts()

    if(posts.length === 0){
        feedPosts.innerHTML = "<p style='text-align:center; color:#6B7280; margin-top:30px;'>No posts yet. Be the first to post!</p>"
        updatePostCount()
        return
    }

    const reversed = posts.slice().reverse()

    reversed.forEach(function(post){

        const card = document.createElement("div")
        card.classList.add("post-card")
        card.setAttribute("id", "post-" + post.id)

        card.innerHTML =
            "<div class='post-top'>" +
                "<div class='avatar small'><i class='fa-solid fa-user'></i></div>" +
                "<div>" +
                    "<h4>" + post.name + "</h4>" +
                    "<p>" + post.date + "</p>" +
                "</div>" +
            "</div>" +
            "<p class='post-content'>" + post.content + "</p>" +
            "<div class='post-footer'>" +
                "<button class='like-btn " + (post.liked ? "liked" : "") + "' onclick='likePost(" + post.id + ")'>" +
                    "<i class='fa-solid fa-thumbs-up'></i> Like <span>" + post.likes + "</span>" +
                "</button>" +
                "<button class='delete-btn' onclick='deletePost(" + post.id + ")'>" +
                    "<i class='fa-solid fa-trash'></i> Delete" +
                "</button>" +
            "</div>"

        feedPosts.appendChild(card)

        $(card).hide().fadeIn(400)

    })

    updatePostCount()
}

// Post button click
postBtn.addEventListener("click", function(){

    const content = postContent.value.trim()

    if(content === ""){
        showPostError("Please write something before posting")
        return
    }

    // If no user found redirect to login
    if(!user){
        window.location.href = "login.html"
    }

    clearPostError()

    const posts = getPosts()

    const newPost = {
        id: Date.now(),
        name: user ? user.fullName : "Anonymous",
        date: getDateTime(),
        content: content,
        likes: 0,
        liked: false
    }

    posts.push(newPost)
    savePosts(posts)

    postContent.value = ""

    loadPosts()
})

// Load posts on page load
loadPosts()