$(document).ready(function() {
    
    // 1. Close Navbar when clicking outside
    $(document).on('click', function(event) {
        // Check if the click is OUTSIDE the navbar container
        if (!$(event.target).closest('.navbar').length) {
            // Collapse the menu
            $('.navbar-collapse').collapse('hide');
        }
    });
    $('.navbar-nav>li>a').on('click', function(){
        $('.navbar-collapse').collapse('hide');
    });
});
       const typingElement = document.getElementById('typing-element');
        const roles = ["Frontend Developer", "UI/UX Designer", "Software Engineer", "Problem Solver"];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function typeEffect() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                typingSpeed = 1000; // Pause at the end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 500;
            }

            setTimeout(typeEffect, typingSpeed);
        }

        // Contact Form Handling
        const contactForm = document.getElementById('contactForm');
        const messageBox = document.getElementById('messageBox');

        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Get values
            const name = document.getElementById('userName').value;
            const email = document.getElementById('userEmail').value;
            const message = document.getElementById('userMessage').value;

            // In a real scenario, you'd send this to a server
            console.log("Form Submission:", { name, email, message });

            // Show success message
            messageBox.textContent = "Thank you for reaching out, " + name + "! I'll get back to you soon.";
            messageBox.style.display = 'block';
            
            // Reset form
            contactForm.reset();

            setTimeout(() => {
                messageBox.style.display = 'none';
            }, 3000);
        });

        window.onload = function() {
            typeEffect();
        };

        // Smooth Navbar Shrink on Scroll
        window.onscroll = function() {
            const nav = document.querySelector('.navigation-bar');
            if (window.scrollY > 50) {
                nav.style.padding = '0.5rem 0';
                nav.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            } else {
                nav.style.padding = '1rem 0';
                nav.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
            }
        };

        