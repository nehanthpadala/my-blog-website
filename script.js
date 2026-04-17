let posts = [
  { 
    title: "AI is the Future", 
    category: "AI",
    content: "Artificial Intelligence is transforming the world rapidly..."
  },
  { 
    title: "Latest Tech News 2026", 
    category: "News",
    content: "Tech industry is growing faster than ever..."
  },
  { 
    title: "How to Learn JavaScript", 
    category: "Tutorials",
    content: "Start with basics, practice daily, and build projects..."
  },
  { 
    title: "My Personal Blog", 
    category: "Blogs",
    content: "This is my personal journey and experiences..."
  }
];

// Display Posts
function displayPosts(filteredPosts) {
  let container = document.getElementById("posts");
  container.innerHTML = "";

  filteredPosts.forEach(post => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.category}</p>
    `;

    div.onclick = () => showPost(post);

    container.appendChild(div);
  });
}

// Filter
function filterPosts(category) {
  if (category === "All") {
    displayPosts(posts);
  } else {
    let filtered = posts.filter(p => p.category === category);
    displayPosts(filtered);
  }
}

// Search
function searchPosts() {
  let input = document.getElementById("search").value.toLowerCase();

  let filtered = posts.filter(p => 
    p.title.toLowerCase().includes(input)
  );

  displayPosts(filtered);
}

// Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// Show Full Post
function showPost(post) {
  let container = document.getElementById("posts");

  container.innerHTML = `
    <button onclick="displayPosts(posts)">⬅ Back</button>
    <h2>${post.title}</h2>
    <p><b>Category:</b> ${post.category}</p>
    <p>${post.content}</p>
  `;
}

// Initial Load
displayPosts(posts);