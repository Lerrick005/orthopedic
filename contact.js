document.addEventListener('DOMContentLoaded', function() {
    // Initialize Google Map
    function initMap() {
        const clinicLocation = { lat: -1.3018, lng: 36.8070 };
        const map = new google.maps.Map(document.getElementById("clinicMap"), {
            zoom: 15,
            center: clinicLocation,
            styles: [
                {
                    "featureType": "poi.medical",
                    "elementType": "geometry",
                    "stylers": [{ "color": "#e0e0e0" }]
                },
                {
                    "featureType": "poi.medical",
                    "elementType": "labels.icon",
                    "stylers": [{ "visibility": "on" }]
                }
            ]
        });
        
        const marker = new google.maps.Marker({
            position: clinicLocation,
            map: map,
            title: "OrthoCare+ Kenya"
        });
        
        const infowindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px;">
                    <h3 style="margin: 0 0 5px; color: #0077b6;">OrthoCare+ Kenya</h3>
                    <p style="margin: 0;">123 Kenyatta Ave, Nairobi, Kenya</p>
                    <p style="margin: 5px 0 0;">
                        <a href="https://www.google.com/maps/dir/?api=1&destination=123+Kenyatta+Ave,+Nairobi,+Kenya" target="_blank">
                            Get Directions
                        </a>
                    </p>
                </div>
            `
        });
        
        marker.addListener("click", () => {
            infowindow.open(map, marker);
        });
        
        infowindow.open(map, marker);
    }
    
    // Initialize FAQ accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            question.classList.toggle('active');
            const answer = question.nextElementSibling;
            answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
            question.setAttribute('aria-expanded', question.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
        });
    });
    
    // Handle SMS links
    const smsLinks = document.querySelectorAll('a[href^="sms:"]');
    smsLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Log the SMS interaction for analytics
            console.log('SMS link clicked:', link.getAttribute('href'));
            // The sms: protocol will automatically open the SMS app
            // No need to prevent default behavior unless specific handling is required
        });
    });
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const formValues = Object.fromEntries(formData.entries());
        
        console.log('Contact form submitted:', formValues);
        
        alert('Thank you for your message! We will respond to your inquiry within 24-48 hours.');
        
        this.reset();
    });
    
    // Initialize map if the element exists
    if (document.getElementById('clinicMap')) {
        initMap();
    }
});