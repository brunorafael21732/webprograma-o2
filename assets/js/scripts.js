/**
 * WebPrograma - Enhanced Interaction Module
 * Handles navigation, modals, forms, and accessibility improvements
 */

const App = {
  /**
   * Initialize navigation toggle (hamburger menu)
   */
  initNavToggle() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('#main-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isExpanded));
      nav.setAttribute('aria-visible', String(!isExpanded));
    });

    // Close menu on link click (mobile)
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        nav.removeAttribute('aria-visible');
      });
    });
  },

  /**
   * Initialize submenu toggles
   */
  initSubmenus() {
    document.querySelectorAll('.sub-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isExpanded));
        const parent = btn.closest('.has-submenu');
        if (parent) parent.setAttribute('aria-expanded', String(!isExpanded));
      });
    });
  },

  /**
   * Initialize modal with focus trap and keyboard handling
   */
  initModal() {
    const modal = document.getElementById('demo-modal');
    const openBtn = document.getElementById('open-demo-modal');
    if (!modal) return;

    const closeBtn = modal.querySelector('.modal-close');
    const focusableElements = 'button,a,[tabindex]:not([tabindex="-1"])';

    const openModal = () => {
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      // Focus first focusable element
      const focusable = modal.querySelector(focusableElements);
      if (focusable) focusable.focus();
      document.addEventListener('keydown', this.handleModalKeydown.bind(this));
    };

    const closeModal = () => {
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      document.removeEventListener('keydown', this.handleModalKeydown.bind(this));
      if (openBtn) openBtn.focus();
    };

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  },

  /**
   * Handle keyboard navigation in modal (focus trap)
   */
  handleModalKeydown(e) {
    const modal = document.getElementById('demo-modal');
    if (modal.getAttribute('aria-hidden') === 'true') return;

    if (e.key === 'Escape') {
      const closeBtn = modal.querySelector('.modal-close');
      if (closeBtn) closeBtn.click();
      return;
    }

    if (e.key === 'Tab') {
      const focusableElements = modal.querySelectorAll(
        'button,a,[tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (e.shiftKey) {
        if (activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    }
  },

  /**
   * Initialize form validation with visual feedback
   */
  initFormValidation() {
    document.querySelectorAll('form[novalidate]').forEach(form => {
      // Real-time validation on input
      form.querySelectorAll('input,select,textarea').forEach(field => {
        field.addEventListener('blur', () => this.validateField(field));
        field.addEventListener('input', () => {
          if (field.classList.contains('invalid')) {
            this.validateField(field);
          }
        });
      });

      // Submit validation
      form.addEventListener('submit', (e) => {
        const fields = form.querySelectorAll('input,select,textarea');
        let isValid = true;

        fields.forEach(field => {
          if (!this.validateField(field)) {
            isValid = false;
          }
        });

        if (!isValid) {
          e.preventDefault();
          const firstInvalid = form.querySelector('.invalid');
          if (firstInvalid) {
            firstInvalid.focus();
            firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      });
    });
  },

  /**
   * Validate a single form field
   */
  validateField(field) {
    const isValid =
      !field.hasAttribute('required') ||
      (field.value && field.value.trim().length > 0);

    if (isValid) {
      field.classList.remove('invalid');
    } else {
      field.classList.add('invalid');
    }
    return isValid;
  },

  /**
   * Initialize all app features
   */
  init() {
    this.initNavToggle();
    this.initSubmenus();
    this.initModal();
    this.initFormValidation();
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());
