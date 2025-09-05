document.addEventListener('DOMContentLoaded', function() {
    // Filter results
    const filterButtons = document.querySelectorAll('.filter-btn');
    const resultItems = document.querySelectorAll('.result-item');

    // Hide all result items by default
    resultItems.forEach(item => {
        item.style.display = 'none';
    });

    // Set the first filter button as active and show its items
    if (filterButtons.length > 0) {
        const firstButton = filterButtons[0];
        firstButton.classList.add('active');
        const defaultFilter = firstButton.getAttribute('data-filter');

        // Show items matching the default filter
        resultItems.forEach(item => {
            if (item.getAttribute('data-category') === defaultFilter) {
                item.style.display = 'block';
            }
        });
    }

    // Add click event listeners to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Filter items: show only those matching the filter
            resultItems.forEach(item => {
                if (item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Initialize lightbox with error handling
    if (typeof lightbox !== 'undefined') {
        lightbox.option({
            'resizeDuration': 200,
            'wrapAround': true,
            'albumLabel': 'Image %1 of %2',
            'positionFromTop': 100
        });
    } else {
        console.warn('Lightbox library is not loaded. Please ensure the Lightbox script is included.');
    }
});