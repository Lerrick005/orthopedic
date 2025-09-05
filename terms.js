document.addEventListener('DOMContentLoaded', function() {
    // Handle SMS links
    const smsLinks = document.querySelectorAll('a[href^="sms:"]');
    smsLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Log the SMS interaction for analytics
            console.log('SMS link clicked:', link.getAttribute('href'));
            // The sms: protocol will automatically open the SMS app
        });
    });
});