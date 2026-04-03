// Toggle between login and sign-up forms
document.getElementById('showSignup').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
  });
  
  document.getElementById('showLogin').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
  });
  
  // Login Form Submission
  document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
  
    fetch('/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          alert('Login successful!');
          showDonorForm();
        } else {
          alert('Invalid email or password.');
        }
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  });
  
  // Sign Up Form Submission
  document.getElementById('signupForm').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
  
    fetch('/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          alert('Sign up successful! Please login.');
          document.getElementById('signupForm').style.display = 'none';
          document.getElementById('loginForm').style.display = 'block';
        } else {
          alert('Error: ' + data.message);
        }
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  });
  
  // Show donor form and inventory after login
  function showDonorForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('donorFormContainer').style.display = 'block';
    document.getElementById('inventoryContainer').style.display = 'block';
    updateInventory();
  }
  
  // Donor Registration Form Submission
  document.getElementById('donorForm').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const name = document.getElementById('name').value;
    const bloodType = document.getElementById('bloodType').value;
    const donationDate = document.getElementById('donationDate').value;
  
    fetch('/registerDonor', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, bloodType, donationDate }),
    })
      .then((response) => response.json())
      .then((data) => {
        alert('Donor registered successfully!');
        updateInventory();
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  });
  
  // Function to update the blood inventory table
  function updateInventory() {
    fetch('/getInventory')
      .then((response) => response.json())
      .then((data) => {
        const tableBody = document.querySelector('#inventoryTable tbody');
        tableBody.innerHTML = ''; // Clear existing rows
  
        data.forEach((item) => {
          const row = document.createElement('tr');
          row.innerHTML = `
            <td>${item.bloodType}</td>
            <td>${item.quantity}</td>
          `;
          tableBody.appendChild(row);
        });
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  }  