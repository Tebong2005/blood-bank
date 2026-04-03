document.addEventListener('DOMContentLoaded', function() {
    // Eligibility Checker
    const checkEligibilityBtn = document.getElementById('checkEligibility');
    const eligibilityResult = document.getElementById('eligibilityResult');
    
    checkEligibilityBtn.addEventListener('click', function() {
        const age = parseInt(document.getElementById('age').value);
        const weight = parseInt(document.getElementById('weight').value);
        const health = document.getElementById('health').value;
        
        // Reset result display
        eligibilityResult.className = 'eligibility-result';
        
        // Validate inputs
        if (isNaN(age) || isNaN(weight) || health === '') {
            eligibilityResult.textContent = 'Please fill in all fields to check your eligibility.';
            eligibilityResult.style.display = 'block';
            return;
        }
        
        // Check eligibility criteria
        let isEligible = true;
        let reasons = [];
        
        if (age < 17) {
            isEligible = false;
            reasons.push('You must be at least 17 years old to donate.');
        }
        
        if (weight < 110) {
            isEligible = false;
            reasons.push('You must weigh at least 110 pounds.');
        }
        
        if (health !== 'good') {
            isEligible = false;
            reasons.push('You must be in good health on the day of donation.');
        }
        
        // Display result
        if (isEligible) {
            eligibilityResult.className = 'eligibility-result eligible';
            eligibilityResult.innerHTML = `
                <h3>You're Eligible!</h3>
                <p>Based on your information, you meet the basic requirements to donate blood.</p>
                <p>Please proceed to schedule your donation appointment.</p>
            `;
        } else {
            eligibilityResult.className = 'eligibility-result not-eligible';
            let reasonsHtml = reasons.map(reason => `<li>${reason}</li>`).join('');
            eligibilityResult.innerHTML = `
                <h3>Not Eligible At This Time</h3>
                <p>Based on your information, you don't currently meet our eligibility requirements:</p>
                <ul>${reasonsHtml}</ul>
                <p>Please check our <a href="/eligibility">full eligibility criteria</a> for more information.</p>
            `;
        }
    });
    
    // Appointment Scheduler
    const schedulerSteps = document.querySelectorAll('.scheduler-step');
    const stepIndicators = document.querySelectorAll('.scheduler-steps .step');
    const nextStepBtns = document.querySelectorAll('.next-step');
    const prevStepBtns = document.querySelectorAll('.prev-step');
    const locationCards = document.querySelectorAll('.location-card');
    const timeSlots = document.querySelectorAll('.time-slot');
    
    // Initialize calendar
    initializeCalendar();
    
    // Location selection
    locationCards.forEach(card => {
        const selectBtn = card.querySelector('.select-location');
        
        selectBtn.addEventListener('click', function() {
            locationCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
        });
    });
    
    // Time slot selection
    timeSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            timeSlots.forEach(s => s.classList.remove('selected'));
            slot.classList.add('selected');
        });
    });
    
    // Next step navigation
    nextStepBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const currentStep = document.querySelector('.scheduler-step.active');
            const nextStepId = btn.getAttribute('data-next');
            const nextStep = document.getElementById(`step-${nextStepId}`);
            
            // Validate current step before proceeding
            if (validateStep(currentStep.id)) {
                currentStep.classList.remove('active');
                nextStep.classList.add('active');
                
                // Update step indicators
                stepIndicators.forEach(step => step.classList.remove('active'));
                document.querySelector(`.scheduler-steps .step[data-step="${nextStepId}"]`).classList.add('active');
                
                // If final step, populate confirmation details
                if (nextStepId === '4') {
                    populateConfirmation();
                }
            }
        });
    });
    
    // Previous step navigation
    prevStepBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const currentStep = document.querySelector('.scheduler-step.active');
            const prevStepId = btn.getAttribute('data-prev');
            const prevStep = document.getElementById(`step-${prevStepId}`);
            
            currentStep.classList.remove('active');
            prevStep.classList.add('active');
            
            // Update step indicators
            stepIndicators.forEach(step => step.classList.remove('active'));
            document.querySelector(`.scheduler-steps .step[data-step="${prevStepId}"]`).classList.add('active');
        });
    });
    
    // Validate step before proceeding
    function validateStep(stepId) {
        if (stepId === 'step-1') {
            const selectedLocation = document.querySelector('.location-card.selected');
            if (!selectedLocation) {
                alert('Please select a donation location.');
                return false;
            }
            return true;
        } else if (stepId === 'step-2') {
            const selectedDay = document.querySelector('.day-cell.selected:not(.disabled)');
            const selectedTime = document.querySelector('.time-slot.selected');
            
            if (!selectedDay || !selectedTime) {
                alert('Please select both a date and time for your appointment.');
                return false;
            }
            return true;
        } else if (stepId === 'step-3') {
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const termsAgreed = document.getElementById('termsAgree').checked;
            
            if (!firstName || !lastName || !email || !phone) {
                alert('Please fill in all required fields.');
                return false;
            }
            
            if (!termsAgreed) {
                alert('You must agree to the Terms of Service and Privacy Policy.');
                return false;
            }
            
            // Simple email validation
            if (!email.includes('@') || !email.includes('.')) {
                alert('Please enter a valid email address.');
                return false;
            }
            
            return true;
        }
        return true;
    }
    
    // Populate confirmation details
    function populateConfirmation() {
        // Location
        const locationCard = document.querySelector('.location-card.selected');
        const locationName = locationCard.querySelector('h4').textContent;
        document.getElementById('confirm-location').textContent = locationName;
        
        // Date
        const selectedDay = document.querySelector('.day-cell.selected').textContent;
        const monthYear = document.querySelector('.month-header h4').textContent;
        document.getElementById('confirm-date').textContent = `${selectedDay} ${monthYear}`;
        
        // Time
        const selectedTime = document.querySelector('.time-slot.selected').textContent;
        document.getElementById('confirm-time').textContent = selectedTime;
        
        // Donor info
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        document.getElementById('confirm-name').textContent = `${firstName} ${lastName}`;
        
        // Email
        const email = document.getElementById('email').value;
        document.getElementById('confirm-email').textContent = email;
    }
    
    // Initialize calendar
    function initializeCalendar() {
        const daysGrid = document.querySelector('.days-grid');
        const monthYearHeader = document.querySelector('.month-header h4');
        const prevMonthBtn = document.querySelector('.prev-month');
        const nextMonthBtn = document.querySelector('.next-month');
        
        let currentDate = new Date();
        let currentMonth = currentDate.getMonth();
        let currentYear = currentDate.getFullYear();
        
        // Render calendar
        function renderCalendar() {
            // Set month/year header
            const monthNames = ["January", "February", "March", "April", "May", "June",
                                "July", "August", "September", "October", "November", "December"];
            monthYearHeader.textContent = `${monthNames[currentMonth]} ${currentYear}`;
            
            // Clear previous days
            daysGrid.innerHTML = '';
            
            // Get first day of month and total days in month
            const firstDay = new Date(currentYear, currentMonth, 1).getDay();
            const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
            
            // Get days from previous month
            const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
            
            // Add days from previous month (disabled)
            for (let i = firstDay - 1; i >= 0; i--) {
                const dayCell = document.createElement('div');
                dayCell.className = 'day-cell disabled';
                dayCell.textContent = daysInPrevMonth - i;
                daysGrid.appendChild(dayCell);
            }
            
            // Add days of current month
            const today = new Date();
            for (let i = 1; i <= daysInMonth; i++) {
                const dayCell = document.createElement('div');
                dayCell.className = 'day-cell';
                dayCell.textContent = i;
                
                // Disable past days
                if (currentYear < today.getFullYear() || 
                    (currentYear === today.getFullYear() && currentMonth < today.getMonth()) ||
                    (currentYear === today.getFullYear() && currentMonth === today.getMonth() && i < today.getDate())) {
                    dayCell.classList.add('disabled');
                }
                
                daysGrid.appendChild(dayCell);
            }
            
            // Calculate total cells (should be 42 to fill 6 rows)
            const totalCells = firstDay + daysInMonth;
            const remainingCells = 42 - totalCells;
            
            // Add days from next month (disabled)
            for (let i = 1; i <= remainingCells; i++) {
                const dayCell = document.createElement('div');
                dayCell.className = 'day-cell disabled';
                dayCell.textContent = i;
                daysGrid.appendChild(dayCell);
            }
            
            // Add event listeners to selectable days
            document.querySelectorAll('.day-cell:not(.disabled)').forEach(cell => {
                cell.addEventListener('click', function() {
                    document.querySelectorAll('.day-cell').forEach(c => c.classList.remove('selected'));
                    cell.classList.add('selected');
                });
            });
        }
        
        // Previous month button
        prevMonthBtn.addEventListener('click', function() {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar();
        });
        
        // Next month button
        nextMonthBtn.addEventListener('click', function() {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            renderCalendar();
        });
        
        // Initial render
        renderCalendar();
    }
});