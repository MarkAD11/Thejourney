// Ubuntu Fraternity KE - Main JavaScript

// Navigation functionality
function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });
  if (sectionId !== 'home') {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      targetSection.classList.add('active');
    }
  }
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
  // Handle anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      if (targetId === 'about') {
        window.location.href = 'about.html';
      }
    });
  });

  // Initialize form handlers
  initializeFormHandlers();
});

// Form handling for membership registration
function initializeFormHandlers() {
  const membershipForm = document.getElementById('membershipForm');
  if (membershipForm) {
    const paymentMethodSelect = document.getElementById('paymentMethod');
    
    if (paymentMethodSelect) {
      paymentMethodSelect.addEventListener('change', function() {
        if (this.value === 'mpesa') {
          membershipForm.onsubmit = function(e) {
            e.preventDefault();
            showMpesaModal();
          };
        } else {
          membershipForm.onsubmit = handleFormSubmit;
        }
      });
    }

    // Set default form handler
    membershipForm.onsubmit = handleFormSubmit;
  }
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault();
  showSuccessMessage('Thank you for your membership registration! We will contact you soon with next steps.');
  document.getElementById('membershipForm').reset();
}

// Show M-Pesa modal
function showMpesaModal() {
  const modal = document.getElementById('mpesaModal');
  if (modal) {
    modal.style.display = 'flex';
    const pinInput = document.getElementById('mpesaPin');
    if (pinInput) {
      pinInput.focus();
    }
  }
}

// Close M-Pesa modal
function closeMpesaModal() {
  const modal = document.getElementById('mpesaModal');
  if (modal) {
    modal.style.display = 'none';
    const pinInput = document.getElementById('mpesaPin');
    if (pinInput) {
      pinInput.value = '';
    }
  }
}

// Submit M-Pesa PIN
function submitMpesaPin() {
  const pin = document.getElementById('mpesaPin').value;
  
  if (pin.length !== 6 || !/^\d{6}$/.test(pin)) {
    showErrorMessage('Please enter a valid 6-digit M-Pesa PIN.');
    return;
  }
  
  closeMpesaModal();
  showSuccessMessage('✅ M-Pesa payment initiated!\nThank you for your membership registration. We will contact you soon.');
  document.getElementById('membershipForm').reset();
}

// Utility functions for notifications
function showSuccessMessage(message) {
  showNotification(message, 'success');
}

function showErrorMessage(message) {
  showNotification(message, 'error');
}

function showNotification(message, type) {
  // Remove existing notifications
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-message">${message}</span>
      <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
    </div>
  `;

  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: ${type === 'success' ? '#4CAF50' : '#f44336'};
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    z-index: 10000;
    max-width: 400px;
    animation: slideInRight 0.3s ease;
  `;

  // Add to page
  document.body.appendChild(notification);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove();
    }
  }, 5000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  .notification-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .notification-close {
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
    margin-left: 15px;
    padding: 0;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .notification-close:hover {
    opacity: 0.8;
  }
`;
document.head.appendChild(notificationStyles);

// Close modal when clicking outside
document.addEventListener('click', function(e) {
  const modal = document.getElementById('mpesaModal');
  if (modal && e.target === modal) {
    closeMpesaModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeMpesaModal();
  }
});

// Form validation
function validateForm(form) {
  const requiredFields = form.querySelectorAll('[required]');
  let isValid = true;

  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = '#f44336';
      isValid = false;
    } else {
      field.style.borderColor = '#ddd';
    }
  });

  return isValid;
}

// Add form validation to membership form
document.addEventListener('DOMContentLoaded', function() {
  const membershipForm = document.getElementById('membershipForm');
  if (membershipForm) {
    membershipForm.addEventListener('submit', function(e) {
      if (!validateForm(this)) {
        e.preventDefault();
        showErrorMessage('Please fill in all required fields.');
      }
    });
  }
});