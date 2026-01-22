document.addEventListener('DOMContentLoaded', () => {
    
    // --- Custom Cursor Logic ---
    try {
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');
        
        if (cursor && follower) {
            document.addEventListener('mousemove', (e) => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
                
                // Slight delay for follower
                setTimeout(() => {
                    follower.style.left = e.clientX + 'px';
                    follower.style.top = e.clientY + 'px';
                }, 50);
            });

            // Hover effects
            const clickableElements = document.querySelectorAll('a, button, .track-card, input');
            clickableElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.classList.add('active');
                    follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
                    follower.style.borderColor = 'transparent';
                });
                el.addEventListener('mouseleave', () => {
                    cursor.classList.remove('active');
                    follower.style.transform = 'translate(-50%, -50%) scale(1)';
                    follower.style.borderColor = 'var(--accent-color)';
                });
            });
        }
    } catch (e) {
        console.error("Cursor initialization failed", e);
    }

    // --- Scroll Animations (IntersectionObserver) ---
    try {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, observerOptions);

        const scrollElements = document.querySelectorAll('[data-scroll]');
        scrollElements.forEach(el => observer.observe(el));
    } catch (e) {
        console.warn("Scroll animation failed. Falling back to default visibility.", e);
        document.querySelectorAll('[data-scroll]').forEach(el => el.style.opacity = 1);
    }

    // --- 3D Tilt Effect for Cards ---
    try {
        const cards = document.querySelectorAll('[data-tilt]');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
                const rotateY = ((x - centerX) / centerX) * 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });
    } catch (e) {
        console.error("Tilt effect error", e);
    }

    // --- Form Validation ---
    try {
        const form = document.querySelector('#registrationForm');
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                console.log("Submit button clicked");
                
                let isValid = true;
                const inputs = form.querySelectorAll('input[required]');
                
                inputs.forEach(input => {
                    const formGroup = input.parentElement;
                    if (!input.value.trim()) {
                        formGroup.classList.add('input-error');
                        isValid = false;
                    } else {
                        formGroup.classList.remove('input-error');
                        // Basic email check
                        if (input.type === 'email' && !input.value.includes('@')) {
                            formGroup.classList.add('input-error');
                            isValid = false;
                        }
                    }
                });

                if (isValid) {
                    // Simulate API call
                    const submitBtn = form.querySelector('.submit-btn');
                    const originalText = submitBtn.textContent;
                    
                    submitBtn.textContent = 'Registering...';
                    submitBtn.style.background = '#4CAF50';
                    
                    setTimeout(() => {
                        alert(`Registration Successful for ${form.name.value}! Welcome to Technovision.`);
                        form.reset();
                        submitBtn.textContent = originalText;
                        submitBtn.style.background = '';
                    }, 1500);
                } else {
                    // Shake effect for error
                    form.animate([
                        { transform: 'translateX(0)' },
                        { transform: 'translateX(-10px)' },
                        { transform: 'translateX(10px)' },
                        { transform: 'translateX(0)' }
                    ], {
                        duration: 300
                    });
                }
            });
            
            // Clear error on input
            form.querySelectorAll('input').forEach(input => {
                input.addEventListener('input', function() {
                    this.parentElement.classList.remove('input-error');
                });
            });
        }
    } catch (e) {
        console.error("Form validation handling failed", e);
    }

    // --- Button Logging (as per Contest Rules) ---
    document.querySelectorAll('button, .cta-button').forEach(btn => {
        btn.addEventListener('click', () => {
            console.log(`Interaction: ${btn.textContent.trim()} clicked`);
        });
    });

    console.log("BMIIT Event Site Loaded - Aesthetic System Active");
});
