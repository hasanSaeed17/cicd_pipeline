
// Contact Button Functionality

const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", function() {
    alert("Thank you for contacting us!");

    // Open email application
    window.location.href = "mailto:info@example.com";
});


// Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// Welcome Message

console.log("Welcome to MyWebsite!");
