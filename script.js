// Welcome Message
console.log("Welcome to Shivani's Portfolio!");

// Navigation Active Effect
const links = document.querySelectorAll("nav ul li a");

links.forEach(link => {
    link.addEventListener("click", function() {
        console.log("You clicked: " + this.innerText);
    });
});