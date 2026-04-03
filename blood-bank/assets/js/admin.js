document.addEventListener('DOMContentLoaded', function() {
    // Sidebar Toggle for Mobile
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const adminSidebar = document.querySelector('.admin-sidebar');
    const adminMain = document.querySelector('.admin-main');
    
    sidebarToggle.addEventListener('click', function() {
        adminSidebar.classList.toggle('active');
    });
    
    // Dashboard Sections Navigation
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const dashboardSections = document.querySelectorAll('.dashboard-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(navLink => navLink.parentElement.classList.remove('active'));
            dashboardSections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked link
            this.parentElement.classList.add('active');
            
            // Show corresponding section
            const target = this.getAttribute('href');
            document.querySelector(target).classList.add('active');
        });
    });
    
    // Initialize DataTables
    $('#hospitalsTable').DataTable({
        responsive: true,
        dom: '<"top"f>rt<"bottom"lip><"clear">',
        pageLength: 10
    });
    
    $('#donorsTable').DataTable({
        responsive: true,
        dom: '<"top"f>rt<"bottom"lip><"clear">',
        pageLength: 10
    });
    
    $('#requestsTable').DataTable({
        responsive: true,
        dom: '<"top"f>rt<"bottom"lip><"clear">',
        pageLength: 10,
        order: [[5, 'desc']]
    });
    
    $('#usersTable').DataTable({
        responsive: true,
        dom: '<"top"f>rt<"bottom"lip><"clear">',
        pageLength: 10
    });
    
    // Initialize Charts
    const bloodTypeCtx = document.getElementById('bloodTypeChart').getContext('2d');
    const bloodTypeChart = new Chart(bloodTypeCtx, {
        type: 'doughnut',
        data: {
            labels: ['O+', 'A+', 'B+', 'AB+', 'O-', 'A-', 'B-', 'AB-'],
            datasets: [{
                data: [32, 28, 15, 5, 8, 7, 3, 2],
                backgroundColor: [
                    '#e63946',
                    '#1d3557',
                    '#457b9d',
                    '#a8dadc',
                    '#ff6b6b',
                    '#4a4e69',
                    '#6a8d92',
                    '#b8d8d8'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right'
                }
            }
        }
    });
    
    const donationsCtx = document.getElementById('donationsChart').getContext('2d');
    const donationsChart = new Chart(donationsCtx, {
        type: 'bar',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Blood Donations',
                data: [45, 38, 52, 47],
                backgroundColor: '#e63946',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
    
    // Hospital Modal
    const addHospitalBtn = document.getElementById('addHospitalBtn');
    const hospitalModal = document.getElementById('hospitalModal');
    const modalCloseBtns = document.querySelectorAll('.modal-close, .modal-cancel');
    
    addHospitalBtn.addEventListener('click', function() {
        hospitalModal.classList.add('active');
    });
    
    modalCloseBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            hospitalModal.classList.remove('active');
        });
    });
    
    // Close modal when clicking outside
    hospitalModal.addEventListener('click', function(e) {
        if (e.target === hospitalModal) {
            hospitalModal.classList.remove('active');
        }
    });
    
    // Form submission
    const hospitalForm = document.getElementById('hospitalForm');
    hospitalForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // In a real implementation, you would send this data to your server
        const formData = {
            name: document.getElementById('hospitalName').value,
            type: document.getElementById('hospitalType').value,
            address: document.getElementById('hospitalAddress').value,
            city: document.getElementById('hospitalCity').value,
            phone: document.getElementById('hospitalPhone').value,
            email: document.getElementById('hospitalEmail').value,
            bloodTypes: Array.from(document.querySelectorAll('input[name="bloodTypes"]:checked')).map(el => el.value),
            hours: document.getElementById('hospitalHours').value,
            admin: document.getElementById('hospitalAdmin').value
        };
        
        console.log('Hospital data:', formData);
        
        // Simulate form submission
        setTimeout(() => {
            alert('Hospital added successfully!');
            hospitalModal.classList.remove('active');
            hospitalForm.reset();
        }, 1000);
    });
    
    // Filter requests
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.textContent.toLowerCase();
            const table = $('#requestsTable').DataTable();
            
            if (filter === 'all') {
                table.search('').columns().search('').draw();
            } else {
                table.column(6).search(filter).draw();
            }
        });
    });
    
    // Notification dropdown
    const notificationBtn = document.querySelector('.notification-btn');
    const notificationDropdown = document.querySelector('.notification-dropdown');
    
    notificationBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        notificationDropdown.style.display = notificationDropdown.style.display === 'block' ? 'none' : 'block';
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function() {
        notificationDropdown.style.display = 'none';
    });
    
    notificationDropdown.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    // Simulate loading data
    setTimeout(() => {
        document.querySelectorAll('.stat-card h3').forEach(stat => {
            animateValue(stat, 0, parseInt(stat.textContent), 1500);
        });
    }, 500);
    
    // Helper function to animate values
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.textContent = Math.floor(progress * (end - start) + start).toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});