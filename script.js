// Enhanced CRDO Site JavaScript with Glass Morphism and Dynamic Animations

// Pre-order button in header - navigate directly to pre-sales area
document.getElementById("preorderBtn").addEventListener("click", () => {
  // Navigate directly to the pre-order section
  document.getElementById("preorder").scrollIntoView({ 
    behavior: "smooth",
    block: "center"
  });
});

// Custom alert function with glass morphism styling
function showCustomAlert(message) {
  const alertDiv = document.createElement('div');
  alertDiv.className = 'custom-alert';
  alertDiv.innerHTML = `
    <div class="alert-content">
      <span class="alert-message">${message}</span>
      <button class="alert-close">×</button>
    </div>
  `;
  
  document.body.appendChild(alertDiv);
  
  // Animate in
  setTimeout(() => alertDiv.classList.add('show'), 10);
  
  // Auto remove after 4 seconds
  setTimeout(() => {
    alertDiv.classList.remove('show');
    setTimeout(() => alertDiv.remove(), 300);
  }, 4000);
  
  // Manual close
  alertDiv.querySelector('.alert-close').addEventListener('click', () => {
    alertDiv.classList.remove('show');
    setTimeout(() => alertDiv.remove(), 300);
  });
}

// Preorder button selection logic with enhanced animations
const preorderOptions = document.querySelectorAll('.preorder-option');
const priceDisplay = document.getElementById("priceDisplay");
const preorderButton = document.getElementById("preorderButton");
let selectedMonths = null;

preorderOptions.forEach(option => {
  option.addEventListener('click', function() {
    // Remove selected class from all options with animation
    preorderOptions.forEach(opt => {
      opt.classList.remove('selected');
      opt.style.transform = 'scale(1)';
    });
    
    // Add selected class to clicked option with enhanced animation
    this.classList.add('selected');
    this.style.transform = 'scale(1.05)';
    
    // Get the selected data
    selectedMonths = parseInt(this.getAttribute('data-months'));
    const selectedPrice = parseFloat(this.getAttribute('data-price'));
    
    // Enhanced price display animation with smooth counting
    animatePriceDisplay(selectedPrice);
    
    // Enable the preorder button with animation
    preorderButton.disabled = false;
    preorderButton.style.transform = 'scale(1.05)';
    setTimeout(() => {
      preorderButton.style.transform = 'scale(1)';
    }, 200);
  });
});

// Enhanced price display animation
function animatePriceDisplay(targetPrice) {
  const prev = parseFloat(priceDisplay.textContent.replace(/[^0-9.]/g, "")) || 0;
  const start = prev;
  const end = targetPrice;
  const duration = 800;
  const startTime = performance.now();

  function updatePrice(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function for smooth animation
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = start + (end - start) * easeOutQuart;
    
    priceDisplay.textContent = `Total: $${current.toFixed(2)}`;
    
    if (progress < 1) {
      requestAnimationFrame(updatePrice);
    } else {
      // Add completion effect
      priceDisplay.style.transform = 'scale(1.1)';
      setTimeout(() => {
        priceDisplay.style.transform = 'scale(1)';
      }, 150);
    }
  }
  
  requestAnimationFrame(updatePrice);
}

// Enhanced smooth scroll for nav links with offset
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const id = link.getAttribute("href").substring(1);
    const section = document.getElementById(id);
    if (section) {
      const offsetTop = section.offsetTop - 100; // Account for fixed nav
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  });
});

// Enhanced Intersection Observer for dynamic animations
const animationObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add staggered animation classes
      if (entry.target.classList.contains('features-grid')) {
        animateFeatureCards(entry.target);
      } else if (entry.target.classList.contains('workflow-container')) {
        animateWorkflowSteps(entry.target);
      } else if (entry.target.classList.contains('testimonials-grid')) {
        animateTestimonialCards(entry.target);
      } else {
        entry.target.classList.add("animate-in");
      }
      
      animationObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
});

// Observe all sections for animations
document.querySelectorAll(".content-section").forEach(section => {
  animationObserver.observe(section);
});

// Staggered animation for feature cards
function animateFeatureCards(container) {
  const cards = container.querySelectorAll('.feature-card');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('animate-in');
    }, index * 150);
  });
}

// Staggered animation for workflow steps
function animateWorkflowSteps(container) {
  const steps = container.querySelectorAll('.workflow-step');
  steps.forEach((step, index) => {
    setTimeout(() => {
      step.classList.add('animate-in');
    }, index * 200);
  });
}

// Staggered animation for testimonial cards
function animateTestimonialCards(container) {
  const cards = container.querySelectorAll('.testimonial-card');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('animate-in');
    }, index * 200);
  });
}

// Enhanced active nav link highlight on scroll
const sections = document.querySelectorAll("main section[id], .hero-section");
const navLinks = document.querySelectorAll("nav a");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const currentId = entry.target.id || 'hero';
      navLinks.forEach(link => {
        const match = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("active", match);
        
        // Add smooth transition effect
        if (match) {
          link.style.transform = 'scale(1.1)';
          setTimeout(() => {
            link.style.transform = 'scale(1)';
          }, 200);
        }
      });
    }
  });
}, { 
  threshold: 0.6,
  rootMargin: "-100px 0px -100px 0px"
});

sections.forEach(section => sectionObserver.observe(section));

// Enhanced FAQ Accordion functionality with smooth animations
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', function() {
    const faqItem = this.parentElement;
    const answer = this.nextElementSibling;
    
    // Close all other FAQ items with animation
    document.querySelectorAll('.faq-item').forEach(item => {
      if (item !== faqItem) {
        item.classList.remove('active');
        item.style.transform = 'scale(1)';
      }
    });
    
    // Toggle current FAQ item with enhanced animation
    const isActive = faqItem.classList.contains('active');
    faqItem.classList.toggle('active');
    
    if (!isActive) {
      faqItem.style.transform = 'scale(1.02)';
      setTimeout(() => {
        faqItem.style.transform = 'scale(1)';
      }, 200);
    }
  });
});

// Enhanced Privacy Policy Modal with glass morphism
const modal = document.getElementById("privacyModal");
const privacyLink = document.getElementById("privacyLink");
const closeBtn = document.querySelector(".modal .close");

privacyLink.addEventListener("click", e => {
  e.preventDefault();
  modal.style.display = "block";
  // Add entrance animation
  setTimeout(() => {
    modal.classList.add('modal-show');
  }, 10);
});

closeBtn.addEventListener("click", () => {
  closeModal();
});

window.addEventListener("click", e => {
  if (e.target === modal) {
    closeModal();
  }
});

function closeModal() {
  modal.classList.remove('modal-show');
  setTimeout(() => {
    modal.style.display = "none";
  }, 300);
}

// Enhanced Stripe payment redirect with validation
const priceLinks = {
  3: "https://buy.stripe.com/00wcN49eQ5nH6tz6OD5wI0c", 
  6: "https://buy.stripe.com/28EcN4fDe3fz19fc8X5wI0d", 
  12: "https://buy.stripe.com/cNi3cu1MobM57xD0qf5wI0e"
};

function redirectToStripe() {
  if (!selectedMonths) {
    showCustomAlert("Please select a plan first.");
    return;
  }
  
  const url = priceLinks[selectedMonths];
  if (!url) {
    showCustomAlert("Payment link for this selection is not configured yet.");
    return;
  }
  
  // Add loading state to button
  const button = document.getElementById("preorderButton");
  const originalText = button.textContent;
  button.textContent = "Redirecting...";
  button.disabled = true;
  
  // Simulate loading delay for better UX
  setTimeout(() => {
    window.location.href = url;
  }, 1000);
}

// Enhanced floating shapes animation
function animateFloatingShapes() {
  const shapes = document.querySelectorAll('.shape');
  shapes.forEach((shape, index) => {
    // Add random movement variations
    const randomX = (Math.random() - 0.5) * 20;
    const randomY = (Math.random() - 0.5) * 20;
    const randomRotation = Math.random() * 360;
    
    shape.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotation}deg)`;
  });
}

// Initialize floating shapes animation
setInterval(animateFloatingShapes, 5000);

// Enhanced scroll-triggered animations
function handleScrollAnimations() {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.floating-shapes');
  
  parallaxElements.forEach(element => {
    const speed = 0.5;
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
}

// Throttled scroll handler for performance
let ticking = false;
function requestTick() {
  if (!ticking) {
    requestAnimationFrame(handleScrollAnimations);
    ticking = true;
  }
}

window.addEventListener('scroll', requestTick);

// Enhanced hover effects for interactive elements
document.addEventListener('DOMContentLoaded', () => {
  // Add hover effects to glass cards
  const glassCards = document.querySelectorAll('.glass-card');
  glassCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  // Add ripple effect to buttons
  const buttons = document.querySelectorAll('.primary-button, .preorder-option');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
});

// Enhanced mobile responsiveness with automatic dropdown
function handleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  let navToggle = document.querySelector('.nav-toggle');
  
  console.log('handleMobileMenu called');
  console.log('navLinks found:', !!navLinks);
  console.log('navToggle found:', !!navToggle);
  console.log('Window width:', window.innerWidth);
  
  // Create toggle button if it doesn't exist
  if (!navToggle) {
    console.log('Creating navToggle button');
    navToggle = document.createElement('button');
    navToggle.className = 'nav-toggle';
    navToggle.innerHTML = '☰';
    navToggle.setAttribute('aria-label', 'Toggle navigation menu');
    // Insert the toggle button after the nav-links div
    navLinks.parentNode.insertBefore(navToggle, navLinks.nextSibling);
    
    // Add click event for toggle
    navToggle.addEventListener('click', () => {
      console.log('Toggle clicked!');
      navLinks.classList.toggle('nav-open');
      navToggle.classList.toggle('nav-open');
      
      // Update aria-expanded for accessibility
      const isExpanded = navLinks.classList.contains('nav-open');
      navToggle.setAttribute('aria-expanded', isExpanded);
      
      console.log('nav-open class:', navLinks.classList.contains('nav-open'));
      console.log('navLinks display style:', window.getComputedStyle(navLinks).display);
    });
  }
  
  // Handle responsive behavior
  if (window.innerWidth <= 1024) {
    console.log('Mobile view - setting up toggle');
    navToggle.style.display = 'flex';
    // Don't set inline display style - let CSS handle it
    navLinks.classList.remove('nav-open');
    
    console.log('Toggle button display set to:', navToggle.style.display);
    console.log('Nav links display computed:', window.getComputedStyle(navLinks).display);
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('nav-open');
        navToggle.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  } else {
    console.log('Desktop view - showing nav links');
    navToggle.style.display = 'none';
    navLinks.style.display = 'flex';
    navLinks.classList.remove('nav-open');
    navToggle.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
}

// Handle resize events
window.addEventListener('resize', handleMobileMenu);
window.addEventListener('load', () => {
  console.log('Page loaded, calling handleMobileMenu');
  handleMobileMenu();
});

// Enhanced performance with requestIdleCallback
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => {
    // Preload critical resources
    const criticalImages = document.querySelectorAll('img[data-src]');
    criticalImages.forEach(img => {
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      }
    });
  });
}

// Add CSS for enhanced animations
const style = document.createElement('style');
style.textContent = `
  .custom-alert {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
    transform: translateX(100%);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .custom-alert.show {
    transform: translateX(0);
  }
  
  .alert-content {
    background: rgba(20, 20, 20, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 215, 10, 0.3);
    border-radius: 15px;
    padding: 1rem 1.5rem;
    color: #ffffff;
    display: flex;
    align-items: center;
    gap: 1rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
  
  .alert-close {
    background: none;
    border: none;
    color: #FFD60A;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: all 0.3s;
  }
  
  .alert-close:hover {
    background: rgba(255, 215, 10, 0.1);
    transform: scale(1.1);
  }
  
  .animate-in {
    animation: slideInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  }
  
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  .nav-toggle {
    display: none;
    background: none;
    border: none;
    color: #FFD60A;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 8px;
    transition: all 0.3s;
  }
  
  .nav-toggle:hover {
    background: rgba(255, 215, 10, 0.1);
  }
  
  @media (max-width: 768px) {
    .nav-toggle {
      display: block;
    }
    
    .nav-links {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: rgba(10, 10, 10, 0.95);
      backdrop-filter: blur(20px);
      flex-direction: column;
      padding: 1rem;
      gap: 1rem;
      transform: translateY(-100%);
      opacity: 0;
      transition: all 0.3s;
    }
    
    .nav-links.nav-open {
      transform: translateY(0);
      opacity: 1;
    }
  }
  
  .modal-show {
    opacity: 1;
    transform: scale(1);
  }
  
  .modal {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0;
  }
  
  .modal-content {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    transform: scale(0.9);
  }
  
  .modal-show .modal-content {
    transform: scale(1);
  }
`;

document.head.appendChild(style);
