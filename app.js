class PresentationController {
  constructor() {
    this.currentSlide = 1;
    this.totalSlides = 12;
    this.slides = document.querySelectorAll('.slide');
    this.prevBtn = document.getElementById('prevBtn');
    this.nextBtn = document.getElementById('nextBtn');
    this.slideCounter = document.getElementById('slideCounter');
    
    this.init();
  }

  init() {
    // Initialize event listeners
    this.prevBtn.addEventListener('click', () => this.previousSlide());
    this.nextBtn.addEventListener('click', () => this.nextSlide());
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => this.handleKeydown(e));
    
    // Initialize UI state
    this.updateSlideCounter();
    this.updateNavigationState();
    
    // Set first slide as active
    this.showSlide(1);
  }

  handleKeydown(event) {
    switch(event.key) {
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        this.previousSlide();
        break;
      case 'ArrowRight':
      case 'ArrowDown':
      case ' ': // Space bar
        event.preventDefault();
        this.nextSlide();
        break;
      case 'Home':
        event.preventDefault();
        this.goToSlide(1);
        break;
      case 'End':
        event.preventDefault();
        this.goToSlide(this.totalSlides);
        break;
      case 'Escape':
        // Could be used for fullscreen toggle in the future
        break;
    }
  }

  nextSlide() {
    if (this.currentSlide < this.totalSlides) {
      this.goToSlide(this.currentSlide + 1);
    }
  }

  previousSlide() {
    if (this.currentSlide > 1) {
      this.goToSlide(this.currentSlide - 1);
    }
  }

  goToSlide(slideNumber) {
    if (slideNumber < 1 || slideNumber > this.totalSlides) {
      return;
    }

    // Remove active class from current slide
    const currentSlideElement = document.querySelector('.slide.active');
    if (currentSlideElement) {
      currentSlideElement.classList.remove('active');
    }

    // Add active class to new slide
    const newSlideElement = document.querySelector(`[data-slide="${slideNumber}"]`);
    if (newSlideElement) {
      newSlideElement.classList.add('active');
    }

    // Update current slide number
    this.currentSlide = slideNumber;

    // Update UI
    this.updateSlideCounter();
    this.updateNavigationState();
    
    // Add subtle animation effect
    this.animateSlideTransition();
  }

  showSlide(slideNumber) {
    // Similar to goToSlide but without transition effects (used for initialization)
    this.slides.forEach((slide, index) => {
      if (index + 1 === slideNumber) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
    
    this.currentSlide = slideNumber;
    this.updateSlideCounter();
    this.updateNavigationState();
  }

  updateSlideCounter() {
    if (this.slideCounter) {
      this.slideCounter.textContent = `${this.currentSlide} / ${this.totalSlides}`;
    }
  }

  updateNavigationState() {
    // Disable/enable navigation buttons based on current slide
    if (this.prevBtn) {
      this.prevBtn.disabled = this.currentSlide === 1;
    }
    
    if (this.nextBtn) {
      this.nextBtn.disabled = this.currentSlide === this.totalSlides;
    }
  }

  animateSlideTransition() {
    // Add a subtle pulse effect to indicate slide change
    const activeSlide = document.querySelector('.slide.active');
    if (activeSlide) {
      activeSlide.style.transform = 'scale(0.98)';
      setTimeout(() => {
        activeSlide.style.transform = 'scale(1)';
      }, 100);
    }
  }

  // Public methods for potential external control
  getCurrentSlide() {
    return this.currentSlide;
  }

  getTotalSlides() {
    return this.totalSlides;
  }

  // Method to jump to specific slides (could be useful for navigation menu)
  jumpToSlide(slideNumber) {
    this.goToSlide(slideNumber);
  }
}

// Additional utility functions
class PresentationUtils {
  static addHoverEffects() {
    // Add hover effects to navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
      button.addEventListener('mouseenter', () => {
        if (!button.disabled) {
          button.style.transform = 'scale(1.05)';
        }
      });
      
      button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
      });
    });
  }

  static addClickFeedback() {
    // Add click feedback to buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
      button.addEventListener('click', () => {
        if (!button.disabled) {
          button.style.transform = 'scale(0.95)';
          setTimeout(() => {
            button.style.transform = 'scale(1)';
          }, 150);
        }
      });
    });
  }

  static handleTouch() {
    // Basic touch/swipe support for mobile devices
    let touchStartX = 0;
    let touchEndX = 0;
    
    const presentationContainer = document.querySelector('.presentation-container');
    
    presentationContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    presentationContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      PresentationUtils.handleSwipe(touchStartX, touchEndX);
    }, { passive: true });
  }

  static handleSwipe(startX, endX) {
    const swipeThreshold = 50; // Minimum distance for a swipe
    const difference = startX - endX;
    
    if (Math.abs(difference) > swipeThreshold) {
      if (difference > 0) {
        // Swipe left - next slide
        window.presentationController.nextSlide();
      } else {
        // Swipe right - previous slide
        window.presentationController.previousSlide();
      }
    }
  }

  static preventDefaultNavigation() {
    // Prevent default browser navigation that might interfere
    document.addEventListener('keydown', (e) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
        e.preventDefault();
      }
    });
  }

  static addAccessibilityFeatures() {
    // Add ARIA labels and roles for better accessibility
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, index) => {
      slide.setAttribute('role', 'tabpanel');
      slide.setAttribute('aria-label', `Slide ${index + 1} of ${slides.length}`);
    });

    const navButtons = document.querySelectorAll('.nav-btn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
      prevBtn.setAttribute('aria-label', 'Go to previous slide');
    }
    
    if (nextBtn) {
      nextBtn.setAttribute('aria-label', 'Go to next slide');
    }
  }
}

// Initialize presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Create global presentation controller instance
  window.presentationController = new PresentationController();
  
  // Add utility features
  PresentationUtils.addHoverEffects();
  PresentationUtils.addClickFeedback();
  PresentationUtils.handleTouch();
  PresentationUtils.preventDefaultNavigation();
  PresentationUtils.addAccessibilityFeatures();
  
  // Optional: Add a subtle loading fade-in effect
  const presentationContainer = document.querySelector('.presentation-container');
  presentationContainer.style.opacity = '0';
  setTimeout(() => {
    presentationContainer.style.transition = 'opacity 0.5s ease-in-out';
    presentationContainer.style.opacity = '1';
  }, 100);
  
  console.log('VistaraBI Presentation initialized successfully');
  console.log(`Total slides: ${window.presentationController.getTotalSlides()}`);
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PresentationController, PresentationUtils };
}