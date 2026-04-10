// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // --- WhatsApp Booking Logic ---
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop the form from actually submitting to a server

            // Get values from the form
            const name = bookingForm.querySelector('input[type="text"]').value;
            const phone = bookingForm.querySelector('input[type="tel"]').value;
            const packageSelected = bookingForm.querySelector('select').value;
            const message = bookingForm.querySelector('textarea').value;

            // Replace with AMROTO's actual phone number (International format without +)
            const phoneNumber = "201000000000"; 

            // Create the WhatsApp message
            const text = `Hello AMROTO! I'm interested in joining your training.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Package:* ${packageSelected}\n*Message:* ${message}`;

            // Encode the message for URL
            const encodedText = encodeURIComponent(text);

            // Redirect to WhatsApp
            window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
        });
    }

    // --- Mobile Menu Toggle (Optional) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navUl.classList.toggle('active');
        });
    }

    // --- Simple Scroll Animation ---
    const cards = document.querySelectorAll('.package-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });

});