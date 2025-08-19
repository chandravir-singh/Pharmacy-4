document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navbar = document.querySelector('.navbar');
    
    mobileMenuBtn.addEventListener('click', function() {
        navbar.classList.toggle('active');
        mobileMenuBtn.innerHTML = navbar.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navbar.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
    
    // Back to top button
    const backToTopBtn = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Testimonial slider
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialDots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    
    function showSlide(index) {
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        testimonialDots.forEach(dot => dot.classList.remove('active'));
        
        testimonialSlides[index].classList.add('active');
        testimonialDots[index].classList.add('active');
        currentSlide = index;
    }
    
    document.querySelector('.testimonial-next').addEventListener('click', function() {
        let nextSlide = (currentSlide + 1) % testimonialSlides.length;
        showSlide(nextSlide);
    });
    
    document.querySelector('.testimonial-prev').addEventListener('click', function() {
        let prevSlide = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
        showSlide(prevSlide);
    });
    
    testimonialDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showSlide(index);
        });
    });
    
    // Auto slide change every 5 seconds
    setInterval(function() {
        let nextSlide = (currentSlide + 1) % testimonialSlides.length;
        showSlide(nextSlide);
    }, 5000);
    
    // Product filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productGrid = document.querySelector('.product-grid');
    
    // Sample product data
    const products = [
        {
            id: 1,
            title: 'Pain Relief Tablets',
            category: 'otc',
            price: 8.99,
            originalPrice: 12.99,
            image: 'images/product1.jpg',
            rating: 4,
            badge: 'Sale'
        },
        {
            id: 2,
            title: 'Antibiotic Cream',
            category: 'otc',
            price: 6.49,
            originalPrice: 8.99,
            image: 'images/product2.jpg',
            rating: 5
        },
        {
            id: 3,
            title: 'Blood Pressure Medication',
            category: 'prescription',
            price: 24.99,
            image: 'images/product3.jpg',
            rating: 4
        },
        {
            id: 4,
            title: 'Multivitamin Supplement',
            category: 'wellness',
            price: 14.99,
            originalPrice: 19.99,
            image: 'images/product4.jpg',
            rating: 4,
            badge: 'Popular'
        },
        {
            id: 5,
            title: 'Hand Sanitizer',
            category: 'personal-care',
            price: 3.99,
            image: 'images/product5.jpg',
            rating: 5
        },
        {
            id: 6,
            title: 'Allergy Relief',
            category: 'otc',
            price: 12.99,
            image: 'images/product6.jpg',
            rating: 4
        },
        {
            id: 7,
            title: 'Diabetes Test Strips',
            category: 'prescription',
            price: 32.99,
            image: 'images/product7.jpg',
            rating: 4
        },
        {
            id: 8,
            title: 'Vitamin D Supplements',
            category: 'wellness',
            price: 9.99,
            image: 'images/product8.jpg',
            rating: 5,
            badge: 'New'
        }
    ];
    
    // Display all products initially
    displayProducts(products);
    
    // Filter products
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            if (filter === 'all') {
                displayProducts(products);
            } else {
                const filteredProducts = products.filter(product => product.category === filter);
                displayProducts(filteredProducts);
            }
        });
    });
    
    // Function to display products
    function displayProducts(productsToDisplay) {
        productGrid.innerHTML = '';
        
        if (productsToDisplay.length === 0) {
            productGrid.innerHTML = '<p class="no-products">No products found in this category.</p>';
            return;
        }
        
        productsToDisplay.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            let badgeHTML = '';
            if (product.badge) {
                badgeHTML = `<div class="product-badge">${product.badge}</div>`;
            }
            
            let originalPriceHTML = '';
            if (product.originalPrice) {
                originalPriceHTML = `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>`;
            }
            
            let ratingHTML = '';
            for (let i = 0; i < 5; i++) {
                if (i < product.rating) {
                    ratingHTML += '<i class="fas fa-star"></i>';
                } else {
                    ratingHTML += '<i class="far fa-star"></i>';
                }
            }
            
            productCard.innerHTML = `
                ${badgeHTML}
                <div class="product-image">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="product-info">
                    <p class="product-category">${formatCategory(product.category)}</p>
                    <h4 class="product-title">${product.title}</h4>
                    <div class="product-price">
                        <span class="current-price">$${product.price.toFixed(2)}</span>
                        ${originalPriceHTML}
                    </div>
                    <div class="product-rating">
                        ${ratingHTML}
                    </div>
                    <div class="product-actions">
                        <button class="add-to-cart">Add to Cart</button>
                        <button class="wishlist-btn"><i class="far fa-heart"></i></button>
                    </div>
                </div>
            `;
            
            productGrid.appendChild(productCard);
        });
        
        // Add to cart functionality
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                const cartCount = document.querySelector('.cart-count');
                let count = parseInt(cartCount.textContent);
                cartCount.textContent = count + 1;
                
                // Animation effect
                cartCount.classList.add('pulse');
                setTimeout(() => {
                    cartCount.classList.remove('pulse');
                }, 500);
            });
        });
        
        // Wishlist functionality
        const wishlistButtons = document.querySelectorAll('.wishlist-btn');
        wishlistButtons.forEach(button => {
            button.addEventListener('click', function() {
                const icon = this.querySelector('i');
                if (icon.classList.contains('far')) {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    this.style.color = 'var(--accent-color)';
                } else {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    this.style.color = 'var(--text-light)';
                }
            });
        });
    }
    
    // Format category for display
    function formatCategory(category) {
        const categories = {
            'prescription': 'Prescription Drugs',
            'otc': 'OTC Medicines',
            'wellness': 'Wellness',
            'personal-care': 'Personal Care'
        };
        return categories[category] || category;
    }
    
    // Counter animation for stats
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    function animateCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / speed;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(animateCounters, 1);
            } else {
                counter.innerText = target;
            }
        });
    }
    
    // Start counter animation when stats section is in view
    const aboutSection = document.querySelector('.about');
    const options = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, options);
    
    observer.observe(aboutSection);
    
    // Animate elements when they come into view
    const animateElements = document.querySelectorAll('.slide-up');
    
    const elementObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-up');
                elementObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    animateElements.forEach(element => {
        elementObserver.observe(element);
    });
    
    // Form submission
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', data);
        
        // Show success message
        alert('Thank you for your message! We will get back to you soon.');
        
        // Reset form
        this.reset();
    });
});