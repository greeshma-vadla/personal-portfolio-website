// Welcome message
console.log("Welcome to Greeshma's Portfolio!");

// Contact button interaction
const contactButton = document.querySelector(".btn");

contactButton.addEventListener("click", function() {
console.log("Thank you for visiting my portfolio!");
});

// Display current year in footer
const footer = document.querySelector("footer p");

footer.textContent = "© " + new Date().getFullYear() +
" Greeshma Vadla | All Rights Reserved";