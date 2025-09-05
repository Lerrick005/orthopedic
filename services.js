document.addEventListener('DOMContentLoaded', function() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        
        header.addEventListener('click', () => {
            const isActive = header.classList.contains('active');
            
            // Close all items
            accordionItems.forEach(i => {
                i.querySelector('.accordion-header').classList.remove('active');
                i.querySelector('.accordion-content').style.maxHeight = null;
            });
            
            // Open current if it wasn't active
            if (!isActive) {
                header.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
        
        // Open the accordion if it's the target of a URL hash
        if (window.location.hash === `#${item.id}`) {
            header.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
            
            // Scroll to the item
            setTimeout(() => {
                header.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    });
});