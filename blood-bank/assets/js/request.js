document.addEventListener('DOMContentLoaded', function() {
    // Form Submission
    const bloodRequestForm = document.getElementById('bloodRequestForm');
    
    bloodRequestForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (validateRequestForm()) {
            // In a real implementation, you would send this data to your server
            const formData = {
                patient: {
                    firstName: document.getElementById('patientFirstName').value,
                    lastName: document.getElementById('patientLastName').value,
                    bloodType: document.getElementById('patientBloodType').value,
                    unitsNeeded: document.getElementById('unitsNeeded').value,
                    diagnosis: document.getElementById('diagnosis').value
                },
                hospital: {
                    name: document.getElementById('hospitalName').value,
                    location: document.getElementById('hospitalLocation').value,
                    urgency: document.getElementById('urgency').value
                },
                requester: {
                    name: document.getElementById('requesterName').value,
                    relationship: document.getElementById('relationship').value,
                    email: document.getElementById('requesterEmail').value,
                    phone: document.getElementById('requesterPhone').value,
                    additionalInfo: document.getElementById('additionalInfo').value
                }
            };
            
            // Simulate form submission
            simulateFormSubmission(formData);
        }
    });
    
    // Validate form
    function validateRequestForm() {
        let isValid = true;
        const requiredFields = bloodRequestForm.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!field.value) {
                field.style.borderColor = '#e63946';
                isValid = false;
                
                // Add event listener to remove error when field is filled
                field.addEventListener('input', function() {
                    if (this.value) {
                        this.style.borderColor = '#ddd';
                    }
                });
            }
        });
        
        // Validate email format
        const email = document.getElementById('requesterEmail');
        if (email.value && !email.value.includes('@')) {
            email.style.borderColor = '#e63946';
            isValid = false;
            
            email.addEventListener('input', function() {
                if (this.value.includes('@')) {
                    this.style.borderColor = '#ddd';
                }
            });
        }
        
        if (!isValid) {
            alert('Please fill in all required fields correctly.');
            return false;
        }
        
        return true;
    }
    
    // Simulate form submission (replace with actual AJAX call in production)
    function simulateFormSubmission(formData) {
        // Show loading state
        const submitBtn = bloodRequestForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        
        // Simulate API call delay
        setTimeout(() => {
            // In a real implementation, you would handle the server response here
            console.log('Form data:', formData);
            
            // Show success message
            alert('Your blood request has been submitted successfully! Our team will contact you shortly.');
            
            // Reset form
            bloodRequestForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
            
            // You could also redirect to a confirmation page
            // window.location.href = '/request-confirmation';
            
        }, 1500);
    }
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other FAQ items
            faqItems.forEach(faqItem => {
                if (faqItem !== item) {
                    faqItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Animate form sections on scroll
    const formSections = document.querySelectorAll('.form-section');
    
    const formObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });
    
    formSections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.5s ease';
        formObserver.observe(section);
    });
});