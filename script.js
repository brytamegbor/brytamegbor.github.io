document.addEventListener('DOMContentLoaded', () => {
    
    // Set dynamic year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 1. Typing Effect Logic
    const texts = [
        "Senior Mobile Engineer",
        "Flutter & Native Developer",
        "Problem Solver",
        "Tech Lead"
    ];
    let count = 0;
    let index = 0;
    let currentText = '';
    let letter = '';
    let isDeleting = false;
    let typingSpeed = 100;

    const typewriterElement = document.getElementById('typewriter');

    function type() {
        if (count === texts.length) {
            count = 0;
        }
        currentText = texts[count];

        if (isDeleting) {
            letter = currentText.slice(0, --index);
            typingSpeed = 50;
        } else {
            letter = currentText.slice(0, ++index);
            typingSpeed = 100;
        }

        typewriterElement.textContent = letter;

        if (!isDeleting && letter.length === currentText.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at the end
        } else if (isDeleting && letter.length === 0) {
            isDeleting = false;
            count++;
            typingSpeed = 500; // Pause before typing new text
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing effect after a short delay
    setTimeout(type, 1000);


    // 2. Scroll Reveal Animations via Intersection Observer
    function reveal() {
        const reveals = document.querySelectorAll('.reveal');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.1, // Trigger when 10% visible
            rootMargin: "0px 0px -50px 0px"
        });

        reveals.forEach(reveal => {
            observer.observe(reveal);
        });
    }

    reveal();


    // 3. Copy Email Functionality
    const copyBtn = document.getElementById('copyEmailBtn');
    const copyFeedback = document.getElementById('copyFeedback');
    
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const email = 'brytamegbor@gmail.com';
            
            navigator.clipboard.writeText(email).then(() => {
                // Show feedback
                copyFeedback.classList.add('show');
                
                // Hide feedback after 2.5 seconds
                setTimeout(() => {
                    copyFeedback.classList.remove('show');
                }, 2500);
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        });
    }

    // 4. Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for fixed navbar
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
