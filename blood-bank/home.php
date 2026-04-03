<?php
session_start();
if (!isset($_SESSION['email'])) {
    header("Location: index.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BloodBank - Donate Blood, Save Lives</title>
    <link rel="stylesheet" href="assets/css/styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar">
        <div class="container">
            <a href="home.html" class="logo">Blood<span>Bank</span></a>
            <ul class="nav-links">
                <li><a href="home.html" class="active">Home</a></li>
                <li><a href="request.html">Request Blood</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
            <div class="nav-buttons">
                <a href="donate.html" class="btn btn-outline">Donate Blood</a>
                <a href="hospitals.html" class="btn btn-primary">Locate Hospital</a>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            <div class="hero-content">
                <h1>Every Drop Counts</h1>
                <p>Join our community of lifesavers. Your blood donation can save up to 3 lives.</p>
                <div class="hero-buttons">
                    <a href="donate.html" class="btn btn-primary">Donate Now</a>
                    <a href="request.html" class="btn btn-secondary">Request Blood</a>
                </div>
            </div>
            <div class="hero-image">
                <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Blood donation">
            </div>
        </div>
    </section>

    <!-- Blood Types Info -->
    <section class="blood-types">
        <div class="container">
            <h2>Blood Types We Need</h2>
            <p>All blood types are valuable, but some are in higher demand</p>
            <div class="blood-grid">
                <div class="blood-card urgent">
                    <div class="blood-type">O-</div>
                    <p>Universal Donor</p>
                    <span>Urgently Needed</span>
                </div>
                <div class="blood-card">
                    <div class="blood-type">O+</div>
                    <p>Most Common</p>
                </div>
                <div class="blood-card urgent">
                    <div class="blood-type">A-</div>
                    <p>Platelets Needed</p>
                    <span>Urgently Needed</span>
                </div>
                <div class="blood-card">
                    <div class="blood-type">A+</div>
                    <p>Always Needed</p>
                </div>
                <div class="blood-card">
                    <div class="blood-type">B-</div>
                    <p>Rare Type</p>
                </div>
                <div class="blood-card">
                    <div class="blood-type">B+</div>
                    <p>Steady Demand</p>
                </div>
                <div class="blood-card urgent">
                    <div class="blood-type">AB-</div>
                    <p>Plasma Donors</p>
                    <span>Urgently Needed</span>
                </div>
                <div class="blood-card">
                    <div class="blood-type">AB+</div>
                    <p>Universal Recipient</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Partner Hospitals -->
    <section class="hospitals">
        <div class="container">
            <h2>Our Partner Hospitals</h2>
            <p>We work with leading medical institutions across the region</p>
            
            <div class="hospital-grid">
                <!-- Hospital 1 -->
                <div class="hospital-card">
                    <div class="hospital-image" style="background-image: url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60');">
                        <span class="distance">2.5 miles</span>
                    </div>
                    <div class="hospital-info">
                        <h3>City General Hospital</h3>
                        <p class="address"><i class="fas fa-map-marker-alt"></i> 123 Health Ave, Downtown</p>
                        <div class="hospital-meta">
                            <span class="rating"><i class="fas fa-star"></i> 4.8</span>
                            <span class="blood-needed"><i class="fas fa-tint"></i> O-, A-</span>
                        </div>
                        <a href="/hospitals/city-general" class="btn btn-small">View Details</a>
                    </div>
                </div>

                <!-- Hospital 2 -->
                <div class="hospital-card">
                    <div class="hospital-image" style="background-image: url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60');">
                        <span class="distance">5.1 miles</span>
                    </div>
                    <div class="hospital-info">
                        <h3>University Medical Center</h3>
                        <p class="address"><i class="fas fa-map-marker-alt"></i> 456 College Blvd, Westside</p>
                        <div class="hospital-meta">
                            <span class="rating"><i class="fas fa-star"></i> 4.6</span>
                            <span class="blood-needed"><i class="fas fa-tint"></i> All Types</span>
                        </div>
                        <a href="/hospitals/university-medical" class="btn btn-small">View Details</a>
                    </div>
                </div>

                <!-- Hospital 3 -->
                <div class="hospital-card">
                    <div class="hospital-image" style="background-image: url('https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60');">
                        <span class="distance">7.3 miles</span>
                    </div>
                    <div class="hospital-info">
                        <h3>Children's Mercy Hospital</h3>
                        <p class="address"><i class="fas fa-map-marker-alt"></i> 789 Hope St, Midtown</p>
                        <div class="hospital-meta">
                            <span class="rating"><i class="fas fa-star"></i> 4.9</span>
                            <span class="blood-needed"><i class="fas fa-tint"></i> O+, AB-</span>
                        </div>
                        <a href="/hospitals/childrens-mercy" class="btn btn-small">View Details</a>
                    </div>
                </div>

                <!-- Hospital 4 -->
                <div class="hospital-card">
                    <div class="hospital-image" style="background-image: url('https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60');">
                        <span class="distance">10.2 miles</span>
                    </div>
                    <div class="hospital-info">
                        <h3>Veterans Health Center</h3>
                        <p class="address"><i class="fas fa-map-marker-alt"></i> 101 Service Rd, Northside</p>
                        <div class="hospital-meta">
                            <span class="rating"><i class="fas fa-star"></i> 4.7</span>
                            <span class="blood-needed"><i class="fas fa-tint"></i> B+, A+</span>
                        </div>
                        <a href="/hospitals/veterans-health" class="btn btn-small">View Details</a>
                    </div>
                </div>
            </div>

            <div class="text-center">
                <a href="hospitals.html" class="btn btn-outline btn-large">Show All Hospitals <i class="fas fa-arrow-right"></i></a>
            </div>
        </div>
    </section>

    <!-- How It Works -->
    <section class="how-it-works">
        <div class="container">
            <h2>How Blood Donation Works</h2>
            <div class="steps">
                <div class="step">
                    <div class="step-number">1</div>
                    <h3>Register</h3>
                    <p>Create your donor profile and complete the health questionnaire</p>
                </div>
                <div class="step">
                    <div class="step-number">2</div>
                    <h3>Schedule</h3>
                    <p>Choose a convenient time and location for your donation</p>
                </div>
                <div class="step">
                    <div class="step-number">3</div>
                    <h3>Donate</h3>
                    <p>The actual donation takes only 8-10 minutes</p>
                </div>
                <div class="step">
                    <div class="step-number">4</div>
                    <h3>Save Lives</h3>
                    <p>Your donation is processed and sent to hospitals in need</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials">
        <div class="container">
            <h2>Stories of Hope</h2>
            <div class="testimonial-slider">
                <div class="testimonial active">
                    <blockquote>
                        "After my accident, I needed 4 units of blood. Thanks to donors like you, I'm alive today to see my daughter grow up."
                    </blockquote>
                    <div class="author">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=60" alt="Michael T.">
                        <p>Michael T.<br><span>Accident Survivor</span></p>
                    </div>
                </div>
                <div class="testimonial">
                    <blockquote>
                        "As a regular donor, I know my blood has helped at least 15 people over the years. It's the easiest way to make a difference."
                    </blockquote>
                    <div class="author">
                        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=60" alt="Sarah K.">
                        <p>Sarah K.<br><span>Regular Donor</span></p>
                    </div>
                </div>
                <div class="testimonial">
                    <blockquote>
                        "My premature baby needed multiple blood transfusions. The donors who gave blood saved her life when she was most vulnerable."
                    </blockquote>
                    <div class="author">
                        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=60" alt="Jennifer L.">
                        <p>Jennifer L.<br><span>Mother</span></p>
                    </div>
                </div>
            </div>
            <div class="slider-controls">
                <button class="slider-prev"><i class="fas fa-chevron-left"></i></button>
                <div class="slider-dots"></div>
                <button class="slider-next"><i class="fas fa-chevron-right"></i></button>
            </div>
        </div>
    </section>

    <!-- Call to Action -->
    <section class="cta">
        <div class="container">
            <h2>Ready to Make a Difference?</h2>
            <p>Join our community of lifesavers today</p>
            <div class="cta-buttons">
                <a href="donate.html" class="btn btn-primary btn-large">Become a Donor</a>
                <a href="request.html" class="btn btn-secondary btn-large">Request Blood</a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-about">
                    <a href="home.html" class="logo">Blood<span>Bank</span></a>
                    <p>Connecting donors with those in need since 2010. Every drop counts.</p>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
                <div class="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="home.html">Home</a></li>
                        <li><a href="donate.html">Donate Blood</a></li>
                        <li><a href="request.html">Request Blood</a></li>
                        <li><a href="hospitals.html">Hospitals</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="logout.php">Logout</a></li>
                    </ul>
                </div>
                <div class="footer-links">
                    <h3>Information</h3>
                    <ul>
                        <li><a href="#">Eligibility</a></li>
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Events</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-contact">
                    <h3>Contact Us</h3>
                    <p><i class="fas fa-map-marker-alt"></i> Crefou Obil Bloodbank, Block 12345</p>
                    <p><i class="fas fa-phone-alt"></i> +237 675140512</p>
                    <p><i class="fas fa-envelope"></i> info@BloodBank.org</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2023 BloodBank. All rights reserved.</p>
                <div class="footer-legal">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>

    <script src="assets/js/script.js"></script>
</body>
</html>