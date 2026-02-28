/**
 * Router & Auth Middleware
 * Handles route protection and role-based access control
 * 
 * @module Router
 */

import { subscribeToAuthState, logOut, getCurrentUserRole, isAuthenticated } from "./auth-service.js";
import { getDashboardForRole } from "./role-service.js";

// Session timeout: 30 minutes
const SESSION_TIMEOUT = 30 * 60 * 1000;

// Flag to prevent multiple initializations
let authGuardsInitialized = false;

/**
 * Initialize auth state listener and route protection
 * Call this on every page load
 */
export function initializeAuthGuards() {
    // Prevent multiple initializations
    if (authGuardsInitialized) {
        return;
    }
    authGuardsInitialized = true;
    
    const currentPath = window.location.pathname;
    const currentPage = currentPath + (currentPath.endsWith('/') ? 'index.html' : '');
    
    // Check auth state once on page load
    if (isAuthenticated()) {
        // User is already authenticated (from session persistence)
        const role = getCurrentUserRole();
        handleAuthenticatedUser({ uid: 'cached' }, role, currentPage);
    } else {
        // User is not authenticated
        handleUnauthenticatedUser(currentPage);
    }

    // Check session timeout periodically
    setInterval(checkSessionTimeout, 60 * 1000);
}

/**
 * Handle unauthenticated user trying to access a page
 */
function handleUnauthenticatedUser(currentPage) {
    const protectedRoutes = ['/dashboard/'];
    const isProtectedRoute = protectedRoutes.some(route => currentPage.includes(route));
    
    if (isProtectedRoute) {
        // Store the attempted route for redirect after login
        sessionStorage.setItem('lastRedirect', currentPage);
        // Redirect to login
        window.location.href = '/login.html';
    }
    // Allow access to public routes
}

/**
 * Handle authenticated user navigation
 */
function handleAuthenticatedUser(user, role, currentPage) {
    // Public routes that should redirect to dashboard if logged in
    const publicRoutes = ['/login.html', '/signup.html'];
    const isPublicRoute = publicRoutes.some(route => currentPage.endsWith(route));
    
    if (isPublicRoute) {
        // Redirect to role-specific dashboard
        const dashboard = getDashboardForRole(role);
        window.location.href = dashboard;
        return;
    }
    
    // Check role access for dashboard pages
    if (currentPage.includes('/dashboard/')) {
        const allowedDashboards = getAllowedDashboardsForRole(role);
        const isAllowed = allowedDashboards.some(dashboard => currentPage.includes(dashboard));
        
        if (!isAllowed) {
            // Redirect to appropriate dashboard
            const dashboard = getDashboardForRole(role);
            window.location.href = dashboard;
            return;
        }
    }
}

/**
 * Get all dashboards a role can access
 */
function getAllowedDashboardsForRole(role) {
    switch (role) {
        case 'patient':
            return ['/dashboard/patient.html'];
        case 'receptionist':
            return ['/dashboard/receptionist.html', '/dashboard/patient.html'];
        case 'doctor':
            return ['/dashboard/doctor.html', '/dashboard/receptionist.html', '/dashboard/patient.html'];
        case 'admin':
            return ['/dashboard/admin.html', '/dashboard/doctor.html', '/dashboard/receptionist.html', '/dashboard/patient.html'];
        default:
            return ['/dashboard/patient.html'];
    }
}

/**
 * Check if session has expired and log out if necessary
 */
function checkSessionTimeout() {
    const sessionStart = sessionStorage.getItem('sessionStart');
    if (!sessionStart) return;
    
    const elapsed = Date.now() - parseInt(sessionStart, 10);
    if (elapsed > SESSION_TIMEOUT) {
        // Session expired - log out
        logOut().then(() => {
            window.location.href = '/login.html?session=expired';
        });
    }
}

/**
 * Protect a route - call this on dashboard page load
 * @param {string[]} allowedRoles - Roles allowed to access this page
 * @returns {Promise<Object>} - { authorized, user, role }
 */
export async function protectRoute(allowedRoles = []) {
    return new Promise((resolve) => {
        // Check if already authenticated
        if (isAuthenticated()) {
            const role = getCurrentUserRole();
            
            if (!role) {
                // No role found, redirect to login
                sessionStorage.setItem('lastRedirect', window.location.pathname);
                window.location.href = '/login.html';
                resolve({ authorized: false, user: null, role: null });
                return;
            }
            
            // Check role access
            if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
                // No access - redirect to appropriate dashboard
                const dashboard = getDashboardForRole(role);
                window.location.href = dashboard;
                resolve({ authorized: false, user: null, role });
                return;
            }
            
            // Check session timeout
            const sessionStart = sessionStorage.getItem('sessionStart');
            if (sessionStart) {
                const elapsed = Date.now() - parseInt(sessionStart, 10);
                if (elapsed > SESSION_TIMEOUT) {
                    logOut().then(() => {
                        window.location.href = '/login.html?session=expired';
                    });
                    resolve({ authorized: false, user: null, role: null });
                    return;
                }
            }
            
            // Authorized - but we need to get full user data
            subscribeToAuthState((user, userRole) => {
                resolve({ authorized: true, user, role: userRole });
            });
            return;
        }
        
        // Not authenticated - redirect to login
        sessionStorage.setItem('lastRedirect', window.location.pathname);
        window.location.href = '/login.html';
        resolve({ authorized: false, user: null, role: null });
    });
}

/**
 * Get redirect URL after successful login
 */
export function getPostLoginRedirect() {
    const lastRedirect = sessionStorage.getItem('lastRedirect');
    if (lastRedirect) {
        sessionStorage.removeItem('lastRedirect');
        return lastRedirect;
    }
    
    const role = getCurrentUserRole();
    if (role) {
        return getDashboardForRole(role);
    }
    
    return '/dashboard/patient.html';
}
