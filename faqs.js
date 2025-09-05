document.addEventListener('DOMContentLoaded', function() {
    // FAQ Accordion Functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            // Close all other FAQs in the same category
            const currentCategory = this.closest('.faq-accordion');
            currentCategory.querySelectorAll('.faq-question').forEach(q => {
                if (q !== this) {
                    q.classList.remove('active');
                    q.nextElementSibling.style.maxHeight = null;
                }
            });
            
            // Toggle current FAQ
            this.classList.toggle('active');
            const answer = this.nextElementSibling;
            
            if (this.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = null;
            }
        });
    });
    
    // FAQ Search Functionality
    const faqSearch = document.getElementById('faqSearch');
    const searchButton = document.getElementById('searchButton');
    
    function searchFAQs() {
        const searchTerm = faqSearch.value.toLowerCase().trim();
        
        if (searchTerm.length < 2) {
            // Show all FAQs if search term is too short
            document.querySelectorAll('.faq-item').forEach(item => {
                item.style.display = 'block';
            });
            return;
        }
        
        let hasResults = false;
        
        document.querySelectorAll('.faq-item').forEach(item => {
            const question = item.querySelector('.faq-question span').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
            
            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
                hasResults = true;
                
                // Open matching FAQs
                const questionBtn = item.querySelector('.faq-question');
                if (!questionBtn.classList.contains('active')) {
                    questionBtn.classList.add('active');
                    item.querySelector('.faq-answer').style.maxHeight = 
                        item.querySelector('.faq-answer').scrollHeight + 'px';
                }
            } else {
                item.style.display = 'none';
            }
        });
        
        // Scroll to first result
        if (hasResults) {
            const firstResult = document.querySelector('.faq-item[style="display: block;"]');
            if (firstResult) {
                firstResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }
    
    // Search on button click
    searchButton.addEventListener('click', searchFAQs);
    
    // Search on Enter key
    faqSearch.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchFAQs();
        }
    });
    
    // Highlight matching category when jumping to it
    const urlHash = window.location.hash;
    if (urlHash) {
        const targetCategory = document.querySelector(urlHash);
        if (targetCategory) {
            // Add highlight effect
            targetCategory.style.animation = 'highlight 2s';
            
            // Scroll to category
            setTimeout(() => {
                targetCategory.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }
    
    // Add animation for category highlighting
    const style = document.createElement('style');
    style.textContent = `
        @keyframes highlight {
            0% { background-color: rgba(0, 119, 182, 0); }
            20% { background-color: rgba(0, 119, 182, 0.1); }
            100% { background-color: rgba(0, 119, 182, 0); }
        }
    `;
    document.head.appendChild(style);
});