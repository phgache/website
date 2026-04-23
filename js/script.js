/* ==========================================================================
   La Réauté — Gîte & Pension de chevaux
   script.js — Constitution v1.1.0
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   T005 — JS Module Bootstrap
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {

  // Motion preference check (T005, T012)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Utility: all matching elements
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  // --------------------------------------------------------------------------
  // T012 — IntersectionObserver fade-in
  // --------------------------------------------------------------------------
  if (!prefersReducedMotion) {
    const fadeEls = $$('.fade-in');

    if ('IntersectionObserver' in window && fadeEls.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      fadeEls.forEach((el) => observer.observe(el));
    } else {
      // Fallback: make all fade-in elements visible immediately
      fadeEls.forEach((el) => el.classList.add('visible'));
    }
  } else {
    // Reduced motion: reveal all immediately
    $$('.fade-in').forEach((el) => el.classList.add('visible'));
  }

  // --------------------------------------------------------------------------
  // Header scroll state
  // --------------------------------------------------------------------------
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // initial state
  }

  // --------------------------------------------------------------------------
  // T023 — Mobile menu toggle
  // --------------------------------------------------------------------------
  const hamburger = document.querySelector('.hamburger');
  const navEl = document.querySelector('.site-nav');

  if (hamburger && navEl) {
    hamburger.addEventListener('click', () => {
      const isOpen = document.body.classList.toggle('nav-open');
      hamburger.setAttribute('aria-expanded', String(isOpen));

      if (isOpen) {
        // Trap focus inside nav when open
        navEl.querySelector('a')?.focus();
      }
    });

    // Close menu when any nav link is clicked
    $$('a', navEl).forEach((link) => {
      link.addEventListener('click', () => {
        document.body.classList.remove('nav-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        document.body.classList.remove('nav-open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.focus();
      }
    });
  }

  // --------------------------------------------------------------------------
  // T016 — Client-side form validation (on blur, per field)
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {

    const MESSAGES = {
      prenom:    'Votre prénom nous permettra de vous répondre personnellement.',
      email:     'Merci d\'indiquer une adresse email valide (ex : nom@domaine.fr).',
      telephone: 'Si vous souhaitez qu\'on vous rappelle, indiquez un numéro valide.',
      motif:     'Précisez l\'objet de votre message pour que nous puissions vous répondre au mieux.',
      message:   'Quelques mots suffisent — dites-nous comment nous pouvons vous aider.',
    };

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    /**
     * Validate a single field. Returns error string or null.
     */
    const validateField = (field) => {
      const { name, value, required, minLength } = field;
      const trimmed = value.trim();

      if (required && !trimmed) return MESSAGES[name] || 'Ce champ est requis.';

      if (name === 'email' && trimmed && !EMAIL_RE.test(trimmed)) return MESSAGES.email;

      if (minLength && trimmed && trimmed.length < parseInt(minLength, 10)) {
        return MESSAGES[name] || `Minimum ${minLength} caractères requis.`;
      }

      if (name === 'motif' && !trimmed) return MESSAGES.motif;

      return null;
    };

    const showError = (field, msg) => {
      const group = field.closest('.form-group');
      if (!group) return;
      let errEl = group.querySelector('.field-error');
      if (!errEl) {
        errEl = document.createElement('span');
        errEl.className = 'field-error';
        errEl.setAttribute('role', 'alert');
        group.appendChild(errEl);
      }
      errEl.textContent = msg;
      errEl.classList.add('visible');
      group.classList.add('has-error');
    };

    const clearError = (field) => {
      const group = field.closest('.form-group');
      if (!group) return;
      const errEl = group.querySelector('.field-error');
      if (errEl) {
        errEl.textContent = '';
        errEl.classList.remove('visible');
      }
      group.classList.remove('has-error');
    };

    // Attach blur listeners
    $$('input, select, textarea', contactForm).forEach((field) => {
      field.addEventListener('blur', () => {
        const error = validateField(field);
        if (error) showError(field, error);
        else clearError(field);
      });

      field.addEventListener('input', () => {
        if (field.closest('.form-group')?.classList.contains('has-error')) {
          const error = validateField(field);
          if (!error) clearError(field);
        }
      });
    });

    // T019 — Dynamic _subject based on motif selection
    const motifSelect = contactForm.querySelector('[name="motif"]');
    const subjectInput = contactForm.querySelector('[name="_subject"]');

    if (motifSelect && subjectInput) {
      motifSelect.addEventListener('change', () => {
        const motifLabel = motifSelect.options[motifSelect.selectedIndex]?.text || 'Demande';
        subjectInput.value = `La Réauté — ${motifLabel}`;
      });
    }

    // --------------------------------------------------------------------------
    // T017 — AJAX form submission via Formspree
    // --------------------------------------------------------------------------
    const submitBtn = contactForm.querySelector('.btn-submit');
    const alertEl = contactForm.querySelector('.form-alert');

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Validate all fields before submit
      let hasErrors = false;
      $$('input, select, textarea', contactForm).forEach((field) => {
        const error = validateField(field);
        if (error) {
          showError(field, error);
          hasErrors = true;
        }
      });

      if (hasErrors) {
        contactForm.querySelector('.has-error input, .has-error select, .has-error textarea')?.focus();
        return;
      }

      // Disable button + show spinner
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Envoi en cours… <span class="spinner" aria-hidden="true"></span>';
      }

      if (alertEl) {
        alertEl.classList.remove('visible');
      }

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' },
        });

        if (response.ok) {
          // Replace form with thank-you message
          const parent = contactForm.parentElement;
          const successEl = document.createElement('div');
          successEl.className = 'form-success fade-in';
          successEl.setAttribute('role', 'status');
          successEl.innerHTML = `
            <p>Merci pour votre message.</p>
            <p>Nous vous répondrons avec soin dans les plus brefs délais.</p>
          `;
          parent.replaceChild(successEl, contactForm);
          // Trigger fade-in
          requestAnimationFrame(() => successEl.classList.add('visible'));
        } else {
          throw new Error('Server error');
        }
      } catch {
        // Bienveillant network fallback — A1 finding: phone to be supplied by owner
        if (alertEl) {
          alertEl.textContent = 'Le message n\'a pas pu être envoyé. Vous pouvez nous contacter directement par téléphone : [Téléphone à communiquer].';
          alertEl.classList.add('visible');
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Envoyer ma demande';
        }
      }
    });
  }

}); // end DOMContentLoaded
