/**
 * UI Authentication Handlers
 * Handles form submissions and UI interactions for auth pages
 * 
 * @module UIAuthHandlers
 */

import { signUp, signIn, logOut, handleAuthError, validateEmail, validatePassword, validatePasswordMatch, validateDisplayName } from "./auth-service.js";
import { getDashboardForRole } from "./role-service.js";

// Get redirect URL (avoid circular dependency with router.js)
function getPostLoginRedirect() {
    const lastRedirect = sessionStorage.getItem('lastRedirect');
    if (lastRedirect) {
        sessionStorage.removeItem('lastRedirect');
        return lastRedirect;
    }
    return null;
}

/**
 * Set loading state on button
 */
function setLoadingState(button, loading, loadingText = 'Loading...') {
    if (!button) return;
    
    if (loading) {
        button.disabled = true;
        button.dataset.originalText = button.textContent;
        button.textContent = loadingText;
        button.classList.add('loading');
    } else {
        button.disabled = false;
        button.textContent = button.dataset.originalText || 'Submit';
        button.classList.remove('loading');
    }
}

/**
 * Show error message on form element
 */
function showFieldError(element, message) {
    if (!element) return;
    
    element.classList.add('error');
    
    let errorElement = element.parentElement.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        element.parentElement.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

/**
 * Clear error message from form element
 */
function clearFieldError(element) {
    if (!element) return;
    
    element.classList.remove('error');
    
    const errorElement = element.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

/**
 * Clear all form errors
 */
function clearFormErrors(form) {
    if (!form) return;
    
    const errorElements = form.querySelectorAll('.error-message');
    errorElements.forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
    
    const inputElements = form.querySelectorAll('.error');
    inputElements.forEach(el => el.classList.remove('error'));
}

/**
 * Show form message
 */
function showFormMessage(container, message, type = 'error') {
    if (!container) return;
    
    container.textContent = message;
    container.className = `form-message ${type}`;
    container.style.display = 'block';
    
    if (type === 'success') {
        setTimeout(() => {
            container.style.display = 'none';
        }, 5000);
    }
}

/**
 * Initialize login form handler
 */
export function initLoginForm(form, errorContainer, submitButton) {
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Clear previous errors
        clearFormErrors(form);
        
        // Get form values
        const email = form.querySelector('[name="email"]')?.value || '';
        const password = form.querySelector('[name="password"]')?.value || '';
        
        // Validate
        const emailValidation = validateEmail(email);
        if (!emailValidation.valid) {
            showFieldError(form.querySelector('[name="email"]'), emailValidation.message);
            return;
        }
        
        if (!password) {
            showFieldError(form.querySelector('[name="password"]'), 'Password is required');
            return;
        }
        
        // Set loading state
        setLoadingState(submitButton, true, 'Signing in...');
        
        try {
            const result = await signIn({ email, password });
            
            if (result.success) {
                // Redirect to appropriate dashboard
                const redirectUrl = getPostLoginRedirect() || getDashboardForRole(result.user.role);
                window.location.href = redirectUrl;
            } else {
                showFormMessage(errorContainer, result.error, 'error');
                setLoadingState(submitButton, false, 'Sign In');
            }
        } catch (error) {
            showFormMessage(errorContainer, handleAuthError(error), 'error');
            setLoadingState(submitButton, false, 'Sign In');
        }
    });
}

/**
 * Initialize signup form handler
 */
export function initSignupForm(form, errorContainer, submitButton) {
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Clear previous errors
        clearFormErrors(form);
        
        // Get form values
        const displayName = form.querySelector('[name="displayName"]')?.value || '';
        const email = form.querySelector('[name="email"]')?.value || '';
        const password = form.querySelector('[name="password"]')?.value || '';
        const confirmPassword = form.querySelector('[name="confirmPassword"]')?.value || '';
        const role = form.querySelector('[name="role"]')?.value || '';
        
        // Validate all fields
        let hasError = false;
        
        const nameValidation = validateDisplayName(displayName);
        if (!nameValidation.valid) {
            showFieldError(form.querySelector('[name="displayName"]'), nameValidation.message);
            hasError = true;
        }
        
        const emailValidation = validateEmail(email);
        if (!emailValidation.valid) {
            showFieldError(form.querySelector('[name="email"]'), emailValidation.message);
            hasError = true;
        }
        
        const passwordValidation = validatePassword(password);
        if (!passwordValidation.valid) {
            showFieldError(form.querySelector('[name="password"]'), passwordValidation.message);
            hasError = true;
        }
        
        const passwordMatchValidation = validatePasswordMatch(password, confirmPassword);
        if (!passwordMatchValidation.valid) {
            showFieldError(form.querySelector('[name="confirmPassword"]'), passwordMatchValidation.message);
            hasError = true;
        }
        
        if (!role) {
            showFieldError(form.querySelector('[name="role"]'), 'Please select a role');
            hasError = true;
        }
        
        if (hasError) return;
        
        // Set loading state
        setLoadingState(submitButton, true, 'Creating account...');
        
        try {
            const result = await signUp({ displayName, email, password, confirmPassword, role });
            
            if (result.success) {
                showFormMessage(errorContainer, 'Account created successfully! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = getDashboardForRole(role);
                }, 1000);
            } else {
                showFormMessage(errorContainer, result.error, 'error');
                setLoadingState(submitButton, false, 'Create Account');
            }
        } catch (error) {
            showFormMessage(errorContainer, handleAuthError(error), 'error');
            setLoadingState(submitButton, false, 'Create Account');
        }
    });
}

/**
 * Initialize logout button handler
 */
export function initLogoutButton(logoutButton) {
    if (!logoutButton) return;
    
    logoutButton.addEventListener('click', async (e) => {
        e.preventDefault();
        
        if (confirm('Are you sure you want to sign out?')) {
            const result = await logOut();
            
            if (result.success) {
                window.location.href = '/index.html';
            } else {
                alert('Sign out failed: ' + result.error);
            }
        }
    });
}

/**
 * Initialize password strength indicator
 */
export function initPasswordStrengthIndicator(passwordInput, strengthIndicator) {
    if (!passwordInput || !strengthIndicator) return;
    
    passwordInput.addEventListener('input', (e) => {
        const password = e.target.value;
        const validation = validatePassword(password);
        
        if (!password) {
            strengthIndicator.style.display = 'none';
            return;
        }
        
        strengthIndicator.style.display = 'block';
        strengthIndicator.className = `password-strength ${validation.strength || 'weak'}`;
        
        const strengthLabels = {
            weak: 'Weak',
            medium: 'Medium',
            strong: 'Strong'
        };
        
        strengthIndicator.textContent = strengthLabels[validation.strength || 'weak'];
    });
}
