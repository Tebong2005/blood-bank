document.addEventListener('DOMContentLoaded', function() {
    // Hospital Search and Filter Functionality
    const hospitalItems = document.querySelectorAll('.hospital-list-item');
    const searchInput = document.getElementById('hospitalSearch');
    const bloodTypeFilter = document.getElementById('bloodTypeFilter');
    const distanceFilter = document.getElementById('distanceFilter');
    const applyFiltersBtn = document.getElementById('applyFilters');
    const resetFiltersBtn = document.getElementById('resetFilters');
    const sortBy = document.getElementById('sortBy');
    
    // Apply Filters
    applyFiltersBtn.addEventListener('click', function() {
        filterHospitals();
    });
    
    // Reset Filters
    resetFiltersBtn.addEventListener('click', function() {
        searchInput.value = '';
        bloodTypeFilter.value = 'all';
        distanceFilter.value = '10';
        sortBy.value = 'distance';
        filterHospitals();
    });
    
    // Search as you type
    searchInput.addEventListener('input', function() {
        filterHospitals();
    });
    
    // Sort when sort option changes
    sortBy.addEventListener('change', function() {
        sortHospitals();
    });
    
    function filterHospitals() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedBloodType = bloodTypeFilter.value;
        const selectedDistance = parseFloat(distanceFilter.value);
        
        let visibleCount = 0;
        
        hospitalItems.forEach(item => {
            const name = item.querySelector('h3').textContent.toLowerCase();
            const bloodTypes = item.getAttribute('data-blood').split(',');
            const distance = parseFloat(item.getAttribute('data-distance'));
            
            // Check search term
            const matchesSearch = name.includes(searchTerm) || searchTerm === '';
            
            // Check blood type
            const matchesBloodType = selectedBloodType === 'all' || bloodTypes.includes(selectedBloodType) || (selectedBloodType === 'all' && item.getAttribute('data-blood') === 'all');
            
            // Check distance
            const matchesDistance = isNaN(selectedDistance) || distance <= selectedDistance;
            
            if (matchesSearch && matchesBloodType && matchesDistance) {
                item.style.display = 'flex';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });
        
        // Update hospital count
        document.querySelector('.hospital-list-header h2').textContent = `${visibleCount} Partner Hospitals`;
        
        // Sort after filtering
        sortHospitals();
    }
    
    function sortHospitals() {
        const sortValue = sortBy.value;
        const container = document.querySelector('.hospital-list');
        const items = Array.from(document.querySelectorAll('.hospital-list-item'));
        
        items.sort((a, b) => {
            if (sortValue === 'name') {
                const nameA = a.querySelector('h3').textContent.toLowerCase();
                const nameB = b.querySelector('h3').textContent.toLowerCase();
                return nameA.localeCompare(nameB);
            } else if (sortValue === 'rating') {
                const ratingA = parseFloat(a.getAttribute('data-rating'));
                const ratingB = parseFloat(b.getAttribute('data-rating'));
                return ratingB - ratingA;
            } else { // distance
                const distanceA = parseFloat(a.getAttribute('data-distance'));
                const distanceB = parseFloat(b.getAttribute('data-distance'));
                return distanceA - distanceB;
            }
        });
        
        // Re-append sorted items
        items.forEach(item => {
            container.appendChild(item);
        });
    }
    
    // Initialize
    filterHospitals();
    
    // Animate hospital items on scroll
    const hospitalObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });
    
    hospitalItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease';
        hospitalObserver.observe(item);
    });
});