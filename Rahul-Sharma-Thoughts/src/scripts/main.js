// This file contains the JavaScript code for the blog website. 
// It handles interactivity, such as loading posts, managing user interactions, and any dynamic content updates.

document.addEventListener('DOMContentLoaded', () => {
    const postsContainer = document.getElementById('posts');

    // Function to load posts from markdown files
    const loadPosts = async () => {
        try {
            const response = await fetch('./posts/example-post.md');
            const text = await response.text();
            displayPost(text);
        } catch (error) {
            console.error('Error loading posts:', error);
        }
    };

    // Function to display the post content
    const displayPost = (content) => {
        const postElement = document.createElement('div');
        postElement.classList.add('post');
        postElement.innerHTML = marked(content); // Assuming marked.js is included for markdown parsing
        postsContainer.appendChild(postElement);
    };

    loadPosts();
});