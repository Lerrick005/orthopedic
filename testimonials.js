document.addEventListener('DOMContentLoaded', function() {
    // Testimonial Form Submission
    const testimonialForm = document.getElementById('testimonialForm');
    const testimonialsContainer = document.getElementById('testimonialsContainer');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    // Sample testimonials data (in a real app, this would come from a database)
    const allTestimonials = [
        {
            name: "Robert Wilson",
            treatment: "Hip Replacement",
            rating: 5,
            text: "The entire process from consultation to post-op care was exceptional. I'm now pain-free and back to playing golf!",
            date: "March 10, 2023",
            photo: "assets/img/patient-4.jpg"
        },
        {
            name: "Lisa Thompson",
            treatment: "Shoulder Surgery",
            rating: 4,
            text: "My shoulder mobility has improved dramatically. The physical therapy program was especially helpful.",
            date: "February 28, 2023",
            photo: "assets/img/patient-5.jpg"
        },
        {
            name: "David Miller",
            treatment: "Knee Arthroscopy",
            rating: 5,
            text: "Quick procedure with minimal downtime. The staff was friendly and professional throughout my treatment.",
            date: "January 15, 2023",
            photo: "assets/img/patient-6.jpg"
        }
    ];
    
    let displayedTestimonials = 3;
    
    // Load more testimonials
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // In a real app, you would fetch more testimonials from a server
            // Here we're just showing the next 3 from our sample data
            const nextTestimonials = allTestimonials.slice(displayedTestimonials, displayedTestimonials + 3);
            
            if (nextTestimonials.length > 0) {
                nextTestimonials.forEach(testimonial => {
                    testimonialsContainer.appendChild(createTestimonialCard(testimonial));
                });
                displayedTestimonials += nextTestimonials.length;
                
                if (displayedTestimonials >= allTestimonials.length) {
                    loadMoreBtn.style.display = 'none';
                }
            } else {
                loadMoreBtn.style.display = 'none';
            }
        });
    }
    
    // Form submission
    if (testimonialForm) {
        testimonialForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(testimonialForm);
            const name = formData.get('name');
            const treatment = formData.get('treatment');
            const rating = formData.get('rating');
            const testimonialText = formData.get('testimonial');
            const photoFile = formData.get('photo');
            
            // Create a new testimonial object
            const newTestimonial = {
                name: name,
                treatment: treatment,
                rating: parseInt(rating),
                text: testimonialText,
                date: new Date().toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                }),
                photo: photoFile && photoFile.size > 0 ? 
                    URL.createObjectURL(photoFile) : 
                    'assets/img/default-patient.jpg'
            };
            
            // In a real app, you would send this data to your server
            // For this demo, we'll just add it to the page
            testimonialsContainer.prepend(createTestimonialCard(newTestimonial));
            
            // Show success message
            alert('Thank you for sharing your experience! Your testimonial has been submitted for review.');
            
            // Reset form
            testimonialForm.reset();
        });
    }
    
    // Helper function to create a testimonial card
    function createTestimonialCard(testimonial) {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        
        // Create rating stars
        let stars = '';
        for (let i = 0; i < 5; i++) {
            stars += `<i class="fas fa-star${i < testimonial.rating ? '' : ' far'}"></i>`;
        }
        
        card.innerHTML = `
            <div class="rating">
                ${stars}
            </div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="patient-info">
                <img src="${testimonial.photo}" alt="${testimonial.name}" class="patient-photo">
                <div>
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.treatment} Patient</p>
                    <p class="testimonial-date">${testimonial.date}</p>
                </div>
            </div>
        `;
        
        return card;
    }
    
    // Initialize any other testimonial-specific functionality
});