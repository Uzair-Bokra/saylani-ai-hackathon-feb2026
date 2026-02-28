/**
 * Role Service
 * Handles role-based access control (RBAC) operations
 * 
 * @module RoleService
 */

import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
import { db } from "../firebase.js";
import { USER_ROLES } from "./auth-service.js";

/**
 * Role-specific dashboard routes
 */
export const ROLE_DASHBOARDS = {
    [USER_ROLES.ADMIN]: '/dashboard/admin.html',
    [USER_ROLES.DOCTOR]: '/dashboard/doctor.html',
    [USER_ROLES.RECEPTIONIST]: '/dashboard/receptionist.html',
    [USER_ROLES.PATIENT]: '/dashboard/patient.html'
};

/**
 * Role display names
 */
export const ROLE_DISPLAY_NAMES = {
    [USER_ROLES.ADMIN]: 'Administrator',
    [USER_ROLES.DOCTOR]: 'Doctor',
    [USER_ROLES.RECEPTIONIST]: 'Receptionist',
    [USER_ROLES.PATIENT]: 'Patient'
};

/**
 * Get the dashboard route for a role
 */
export function getDashboardForRole(role) {
    return ROLE_DASHBOARDS[role] || ROLE_DASHBOARDS[USER_ROLES.PATIENT];
}

/**
 * Get user role from Firestore (fallback if not in session storage)
 */
export async function fetchUserRole(userId) {
    try {
        const userDoc = await getDoc(doc(db, 'users', userId));
        if (userDoc.exists()) {
            return userDoc.data().role;
        }
        return null;
    } catch (error) {
        console.error('Error fetching user role:', error);
        return null;
    }
}

/**
 * Check if a role can access a specific route
 */
export function canAccessRoute(role, route) {
    if (!role) return false;
    
    // Public routes
    const publicRoutes = ['/', '/index.html', '/login.html', '/signup.html'];
    if (publicRoutes.some(r => route === r || route.endsWith(r))) {
        return true;
    }
    
    // Dashboard routes - check role access
    if (route.includes('/dashboard/')) {
        // Patient can only access patient dashboard
        if (role === USER_ROLES.PATIENT) {
            return route.includes('/dashboard/patient.html');
        }
        
        // Receptionist can access patient and receptionist dashboards
        if (role === USER_ROLES.RECEPTIONIST) {
            return route.includes('/dashboard/receptionist.html') || 
                   route.includes('/dashboard/patient.html');
        }
        
        // Doctor can access patient, receptionist, and doctor dashboards
        if (role === USER_ROLES.DOCTOR) {
            return route.includes('/dashboard/doctor.html') || 
                   route.includes('/dashboard/receptionist.html') ||
                   route.includes('/dashboard/patient.html');
        }
        
        // Admin can access all dashboards
        if (role === USER_ROLES.ADMIN) {
            return true;
        }
    }
    
    return true;
}
