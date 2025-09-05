document.addEventListener('DOMContentLoaded', function() {
    // Initialize date picker
    const datePicker = flatpickr("#appointment-date", {
        minDate: "today",
        maxDate: new Date().fp_incr(30), // 30 days from now
        disable: [
            function(date) {
                // Disable weekends
                return (date.getDay() === 0 || date.getDay() === 6);
            }
        ]
    });
    
    // Initialize DOB picker
    flatpickr("#dob", {
        maxDate: "today",
        dateFormat: "m/d/Y"
    });
    
    // Sample available time slots data
    const availableSlots = {
        "morning": ["9:00 AM", "10:00 AM", "11:00 AM"],
        "afternoon": ["1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"]
    };
    
    // When date is selected, show available time slots
    datePicker.config.onChange.push(function(selectedDates) {
        updateTimeSlots(selectedDates[0]);
    });
    
    function updateTimeSlots(selectedDate) {
        const slotsContainer = document.getElementById('timeSlots');
        slotsContainer.innerHTML = '';
        
        // Determine if it's AM or PM
        const isMorning = selectedDate.getHours() < 12;
        const slots = isMorning ? availableSlots.morning : availableSlots.afternoon;
        
        if (slots.length === 0) {
            slotsContainer.innerHTML = '<p class="no-slots">No available slots for this date</p>';
            return;
        }
        
        slots.forEach(slot => {
            const slotElement = document.createElement('div');
            slotElement.className = 'time-slot';
            slotElement.textContent = slot;
            
            // Randomly mark some slots as unavailable (for demo)
            if (Math.random() > 0.7) {
                slotElement.classList.add('unavailable');
            } else {
                slotElement.addEventListener('click', function() {
                    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
                    this.classList.add('selected');
                    document.getElementById('summary-datetime').textContent = 
                        `${selectedDate.toDateString()} at ${slot}`;
                });
            }
            
            slotsContainer.appendChild(slotElement);
        });
    }
    
    // Multi-step form navigation
    const formSteps = document.querySelectorAll('.form-step');
    const nextButtons = document.querySelectorAll('.next-step');
    const prevButtons = document.querySelectorAll('.prev-step');
    
    nextButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = this.closest('.form-step');
            const nextStepNum = this.getAttribute('data-next');
            const nextStep = document.querySelector(`.form-step[data-step="${nextStepNum}"]`);
            
            // Validate current step before proceeding
            if (validateStep(currentStep)) {
                currentStep.classList.remove('active');
                nextStep.classList.add('active');
                
                // Update step indicator
                document.querySelector(`.step[data-step="${nextStepNum}"]`).classList.add('active');
                
                // Update summary information
                updateSummary();
            }
        });
    });
    
    prevButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = this.closest('.form-step');
            const prevStepNum = this.getAttribute('data-prev');
            const prevStep = document.querySelector(`.form-step[data-step="${prevStepNum}"]`);
            
            currentStep.classList.remove('active');
            prevStep.classList.add('active');
            
            // Update step indicator
            document.querySelector(`.step[data-step="${currentStep.dataset.step}"]`).classList.remove('active');
        });
    });
    
    // Validate form step
    function validateStep(step) {
        let isValid = true;
        
        if (step.dataset.step === "2") {
            const selectedSlot = document.querySelector('.time-slot.selected');
            if (!selectedSlot) {
                alert('Please select an available time slot');
                isValid = false;
            }
        }
        
        return isValid;
    }
    
    // Update summary information
    function updateSummary() {
        // Service type
        const serviceType = document.querySelector('input[name="appointment-type"]:checked');
        if (serviceType) {
            document.getElementById('summary-service').textContent = 
                serviceType.nextElementSibling.querySelector('h4').textContent;
        }
        
        // Patient info
        const fullName = document.getElementById('full-name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        
        if (fullName) {
            document.getElementById('summary-patient').textContent = fullName;
        }
        
        if (email || phone) {
            document.getElementById('summary-contact').textContent = 
                `${email} | ${phone}`;
        }
    }
    
    // Form submission
    const appointmentForm = document.getElementById('appointmentForm');
    
    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(this);
        const formValues = Object.fromEntries(formData.entries());
        
        // Here you would typically send this data to your server
        console.log('Appointment booked:', formValues);
        
        // Show confirmation
        alert(`Thank you! Your appointment has been scheduled. A confirmation has been sent to ${formValues.email}`);
        
        // Reset form
        this.reset();
        
        // Reset to first step
        document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
        document.querySelector('.form-step[data-step="1"]').classList.add('active');
        
        // Reset steps
        document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
        document.querySelector('.step[data-step="1"]').classList.add('active');
    });
    
    // Update summary when patient info changes
    document.getElementById('full-name').addEventListener('input', updateSummary);
    document.getElementById('email').addEventListener('input', updateSummary);
    document.getElementById('phone').addEventListener('input', updateSummary);
    
    // Update service type when changed
    document.querySelectorAll('input[name="appointment-type"]').forEach(input => {
        input.addEventListener('change', function() {
            document.getElementById('summary-service').textContent = 
                this.nextElementSibling.querySelector('h4').textContent;
        });
    });
});