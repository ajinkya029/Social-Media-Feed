// Posts Data

const posts = [

    {
        username: "John Doe",
        image: "./images/cycle.jpg",
        caption: "Beautiful sunset today 🌅",
        likes: 0,
        comments: []
    },

    {
        username: "Emma",
        image: "./images/sea.jpg",
        caption: "Weekend vibes 😍",
        likes: 0,
        comments: []
    },

    {
        username: "Alex",
        image: "./images/top-view.jpg",
        caption: "Travel is life ✈️",
        likes: 0,
        comments: []
    }

];

// Feed Container

const feed = document.getElementById("feed");

// Display Posts

function displayPosts() {

    feed.innerHTML = "";

    posts.forEach((post, index) => {

        const card = document.createElement("div");

        card.className = "post";

        card.innerHTML = `

        <img src="${post.image}" alt="Post Image">

        <div class="content">

            <div class="username">${post.username}</div>

            <div class="caption">${post.caption}</div>

            <p>❤️ Likes: <span id="likes-${index}">${post.likes}</span></p>

        </div>

        <div class="actions">

            <button onclick="likePost(${index})">👍 Like</button>

            <button onclick="sharePost()">📤 Share</button>

        </div>

        <div class="comment-box">

            <input
            type="text"
            id="comment-${index}"
            placeholder="Write a comment">

            <button onclick="addComment(${index})">
            Post
            </button>

        </div>

        <div class="comments" id="comments-${index}">
        </div>

        `;

        feed.appendChild(card);

    });

}

// Like Function

function likePost(index) {

    posts[index].likes++;

    displayPosts();

}

// Add Comment

function addComment(index) {

    const input = document.getElementById(`comment-${index}`);

    if (input.value.trim() === "") return;

    posts[index].comments.push(input.value);

    displayPosts();

    showComments();

}

// Display Comments

function showComments() {

    posts.forEach((post, index) => {

        const area = document.getElementById(`comments-${index}`);

        if (area) {

            area.innerHTML = post.comments.map(comment => `
            <p>💬 ${comment}</p>
            `).join("");

        }

    });

}

// Share

function sharePost() {

    alert("Post Shared!");

}

// Initial Load

displayPosts();

showComments();