document.addEventListener('DOMContentLoaded', function() {
    // Handle SMS links
    const smsLinks = document.querySelectorAll('a.sms-link');
    smsLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            console.log('SMS link clicked:', link.getAttribute('href'));
            // The sms: protocol will automatically open the SMS app
        });
    });
});