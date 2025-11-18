// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll reveal animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sound cards and sections
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.sound-card, .category-card, .advantage-card, .audience-card');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Simulate audio play functionality
document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const isPlaying = this.classList.contains('playing');
        
        // Stop all other playing buttons
        document.querySelectorAll('.play-btn.playing').forEach(playingBtn => {
            playingBtn.classList.remove('playing');
            playingBtn.innerHTML = '<i class="fas fa-play"></i>';
        });
        
        if (!isPlaying) {
            this.classList.add('playing');
            this.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            this.classList.remove('playing');
            this.innerHTML = '<i class="fas fa-play"></i>';
        }
    });
});

// // Add hover effect to buttons
// document.querySelectorAll('.btn, .action-btn').forEach(btn => {
//     btn.addEventListener('mouseenter', function() {
//         this.style.transform = 'translateY(-2px)';
//     });
    
//     btn.addEventListener('mouseleave', function() {
//         this.style.transform = 'translateY(0)';
//     });
// });

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.background = '#fff';
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// // Filter functionality for sound effects
// const filterButtons = document.querySelectorAll('.filter-btn');
// const soundCards = document.querySelectorAll('.sound-card');

// filterButtons.forEach(btn => {
//     btn.addEventListener('click', function() {
//         // Remove active class from all buttons
//         filterButtons.forEach(b => b.classList.remove('active'));
//         // Add active class to clicked button
//         this.classList.add('active');

        
//         const filter = this.dataset.filter;
        
//         soundCards.forEach(card => {
//             if (filter === 'all' || card.dataset.category === filter) {
//                 card.style.display = 'block';
//                 setTimeout(() => {
//                     card.style.opacity = '1';
//                     card.style.transform = 'translateY(0)';
//                 }, 10);
//             } else {
//                 card.style.opacity = '0';
//                 card.style.transform = 'translateY(20px)';
//                 setTimeout(() => {
//                     card.style.display = 'none';
//                 }, 300);
//             }
//         });
//     });
// });

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with email: ${email}`);
        this.reset();
    });
}

// Add ripple effect to buttons
document.querySelectorAll('.btn, .action-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        this.appendChild(ripple);
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        setTimeout(() => ripple.remove(), 600);
    });
});

console.log('Profunk Audio website loaded successfully!');

// Button click logging for all buttons
document.addEventListener('DOMContentLoaded', () => {
    // Explore button
    const exploreBtn = document.querySelector('.explore-btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            console.log('Explore button pressed');
        });
    }

    // Contact button in navbar
    const contactBtn = document.querySelector('.contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            console.log('Contact button pressed');
        });
    }

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            console.log(`Filter button pressed: ${btn.textContent.trim()}`);
        });
    });

    // All Sound Categories button
    const allSoundBtn = document.querySelector('.all-sound-btn');
    if (allSoundBtn) {
        allSoundBtn.addEventListener('click', () => {
            console.log('All Sound Categories button pressed');
        });
    }

    // Read more buttons
    const readMoreBtns = document.querySelectorAll('.read-more-btn');
    readMoreBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            console.log(`Read More button pressed (Card ${index + 1})`);
        });
    });

    // Access button
    const accessBtn = document.querySelector('.access-btn');
    if (accessBtn) {
        accessBtn.addEventListener('click', () => {
            console.log('Get Access Now button pressed');
        });
    }

    // Play buttons
    const playBtns = document.querySelectorAll('.play-btn');
    playBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            console.log(`Play button pressed (Sound Card ${index + 1})`);
        });
    });

    // Action icon buttons (download, share, like)
    const actionBtns = document.querySelectorAll('.action-icon-btn');
    actionBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const cardIndex = Math.floor(index / 3) + 1;
            const actionType = (index % 3) === 0 ? 'Download' : (index % 3) === 1 ? 'Share' : 'Like';
            console.log(`${actionType} button pressed (Sound Card ${cardIndex})`);
        });
    });

    // Volume buttons
    const volumeBtns = document.querySelectorAll('.volume-btn');
    volumeBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            console.log(`Volume button pressed (Sound Card ${index + 1})`);
        });
    });

    // Copy buttons
    const copyBtns = document.querySelectorAll('.copy-btn');
    copyBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            console.log(`Copy button pressed (Category Card ${index + 1})`);
        });
    });

    // Social icons
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach((icon, index) => {
        icon.addEventListener('click', () => {
            const socialNames = ['Facebook', 'LinkedIn', 'X (Twitter)'];
            console.log(`${socialNames[index]} icon clicked`);
        });
    });

    // Navigation links
    const navLinks = document.querySelectorAll('.nav-links a:not(.contact-btn)');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            console.log(`Navigation link pressed: ${link.textContent.trim()}`);
        });
    });

    // Footer links
    const footerLinks = document.querySelectorAll('.footer-column a');
    footerLinks.forEach(link => {
        link.addEventListener('click', () => {
            console.log(`Footer link pressed: ${link.textContent.trim()}`);
        });
    });
});
