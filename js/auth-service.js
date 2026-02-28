/**
 * Authentication Service
 * Handles all Firebase Authentication operations
 * 
 * @module AuthService
 */

import { 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendEmailVerification,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";
import { 
    doc, 
    setDoc, 
    getDoc, 
    updateDoc, 
    serverTimestamp,
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
import { auth, db } from "../firebase.js";

// Valid roles (centralized)
export const USER_ROLES = {
    ADMIN: 'admin',
    DOCTOR: 'doctor',
    RECEPTIONIST: 'receptionist',
    PATIENT: 'patient'
};

// Session storage keys
const STORAGE_KEYS = {
    USER_ROLE: 'userRole',
    LAST_REDIRECT: 'lastRedirect',
    SESSION_START: 'sessionStart'
};

/**
 * Get client IP address (for audit logging)
 */
async function getClientIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        return data.ip || 'unknown';
    } catch (error) {
        console.warn('Could not fetch client IP:', error);
        return 'unknown';
    }
}

/**
 * Create audit log entry (HIPAA compliance)
 */
async function createAuditLog(action, resource, resourceId, success, errorMessage = null, userId = null, userEmail = null) {
    try {
        const [ipAddress, userAgent] = await Promise.all([
            getClientIP(),
            Promise.resolve(navigator.userAgent)
        ]);

        await addDoc(collection(db, 'auditLogs'), {
            userId: userId || 'anonymous',
            userEmail: userEmail || 'anonymous',
            action,
            resource,
            resourceId,
            timestamp: serverTimestamp(),
            ipAddress,
            userAgent,
            success,
            errorMessage
        });
    } catch (logError) {
        console.error('Audit log creation failed:', logError);
    }
}

/**
 * Validate email format
 */
export function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || email.trim().length === 0) {
        return { valid: false, message: 'Email is required' };
    }
    if (!emailPattern.test(email)) {
        return { valid: false, message: 'Invalid email format' };
    }
    return { valid: true, message: '' };
}

/**
 * Validate password strength
 */
export function validatePassword(password) {
    if (!password || password.length === 0) {
        return { valid: false, message: 'Password is required', strength: 'weak' };
    }
    if (password.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters', strength: 'weak' };
    }
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one uppercase letter', strength: 'weak' };
    }
    if (!/[0-9]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one number', strength: 'weak' };
    }
    
    // Calculate password strength
    let strength = 'weak';
    let score = 0;
    
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    if (score >= 4) strength = 'strong';
    else if (score >= 2) strength = 'medium';
    
    return { valid: true, message: '', strength };
}

/**
 * Validate password confirmation match
 */
export function validatePasswordMatch(password, confirmPassword) {
    if (!confirmPassword || confirmPassword.length === 0) {
        return { valid: false, message: 'Please confirm your password' };
    }
    if (password !== confirmPassword) {
        return { valid: false, message: 'Passwords do not match' };
    }
    return { valid: true, message: '' };
}

/**
 * Validate display name
 */
export function validateDisplayName(name) {
    if (!name || name.trim().length === 0) {
        return { valid: false, message: 'Name is required' };
    }
    if (name.trim().length < 2) {
        return { valid: false, message: 'Name must be at least 2 characters' };
    }
    if (name.trim().length > 50) {
        return { valid: false, message: 'Name must be less than 50 characters' };
    }
    return { valid: true, message: '' };
}

/**
 * Validate role selection
 */
export function validateRole(role) {
    const validRoles = Object.values(USER_ROLES);
    if (!role || role.trim().length === 0) {
        return { valid: false, message: 'Role selection is required' };
    }
    if (!validRoles.includes(role)) {
        return { valid: false, message: 'Invalid role selected' };
    }
    return { valid: true, message: '' };
}

/**
 * Sign up a new user
 * @param {Object} userData - User registration data
 */
export async function signUp(userData) {
    const { email, password, confirmPassword, displayName, role, phone } = userData;

    // Validate all inputs
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
        return { success: false, user: null, error: emailValidation.message };
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
        return { success: false, user: null, error: passwordValidation.message };
    }

    if (password !== confirmPassword) {
        return { success: false, user: null, error: 'Passwords do not match' };
    }

    const roleValidation = validateRole(role);
    if (!roleValidation.valid) {
        return { success: false, user: null, error: roleValidation.message };
    }

    try {
        // Create Firebase Auth user
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update display name in Firebase Auth
        await updateProfile(user, { displayName });

        // Create user document in Firestore
        const userDataFirestore = {
            uid: user.uid,
            email: email.toLowerCase().trim(),
            role,
            displayName,
            phone: phone || null,
            photoURL: null,
            emailVerified: false,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            lastLogin: serverTimestamp(),
            isActive: true,
            metadata: {
                signupIP: await getClientIP(),
                signupUserAgent: navigator.userAgent
            }
        };

        await setDoc(doc(db, 'users', user.uid), userDataFirestore);

        // Send email verification
        await sendEmailVerification(user);

        // Create audit log
        await createAuditLog('USER_SIGNUP', 'users', user.uid, true, null, user.uid, email);

        // Store role in session storage
        sessionStorage.setItem(STORAGE_KEYS.USER_ROLE, role);
        sessionStorage.setItem(STORAGE_KEYS.SESSION_START, Date.now().toString());

        return { 
            success: true, 
            user: { uid: user.uid, email: user.email, displayName, role }, 
            error: null 
        };

    } catch (error) {
        const errorMessage = handleAuthError(error);
        await createAuditLog('USER_SIGNUP', 'users', 'unknown', false, errorMessage, null, email);
        return { success: false, user: null, error: errorMessage };
    }
}

/**
 * Sign in an existing user
 */
export async function signIn(credentials) {
    const { email, password } = credentials;

    // Validate inputs
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
        return { success: false, user: null, error: emailValidation.message };
    }

    if (!password || password.length === 0) {
        return { success: false, user: null, error: 'Password is required' };
    }

    try {
        // Sign in with Firebase Auth
        const userCredential = await signInWithEmailAndPassword(auth, email.toLowerCase().trim(), password);
        const user = userCredential.user;

        // Fetch user document from Firestore
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists()) {
            await createAuditLog('USER_LOGIN', 'users', user.uid, false, 'User document not found', user.uid, email);
            return { success: false, user: null, error: 'User profile not found. Please contact support.' };
        }

        const userData = userDoc.data();

        // Check if user is active
        if (!userData.isActive) {
            await signOut(auth);
            await createAuditLog('USER_LOGIN', 'users', user.uid, false, 'Account deactivated', user.uid, email);
            return { success: false, user: null, error: 'Your account has been deactivated. Please contact support.' };
        }

        // Update last login timestamp
        await updateDoc(userDocRef, {
            lastLogin: serverTimestamp(),
            updatedAt: serverTimestamp(),
            'metadata.lastLoginIP': await getClientIP()
        });

        // Store role in session storage
        sessionStorage.setItem(STORAGE_KEYS.USER_ROLE, userData.role);
        sessionStorage.setItem(STORAGE_KEYS.SESSION_START, Date.now().toString());

        // Create audit log
        await createAuditLog('USER_LOGIN', 'users', user.uid, true, null, user.uid, email);

        return { 
            success: true, 
            user: { 
                uid: user.uid, 
                email: user.email, 
                displayName: userData.displayName,
                role: userData.role,
                emailVerified: user.emailVerified
            }, 
            error: null 
        };

    } catch (error) {
        const errorMessage = handleAuthError(error);
        await createAuditLog('USER_LOGIN', 'users', 'unknown', false, errorMessage, null, email);
        return { success: false, user: null, error: errorMessage };
    }
}

/**
 * Sign out the current user
 */
export async function logOut() {
    try {
        const currentUser = auth.currentUser;
        
        if (currentUser) {
            await createAuditLog('USER_LOGOUT', 'users', currentUser.uid, true, null, currentUser.uid, currentUser.email);
        }

        await signOut(auth);

        // Clear session storage
        sessionStorage.removeItem(STORAGE_KEYS.USER_ROLE);
        sessionStorage.removeItem(STORAGE_KEYS.LAST_REDIRECT);
        sessionStorage.removeItem(STORAGE_KEYS.SESSION_START);

        return { success: true, error: null };

    } catch (error) {
        const errorMessage = handleAuthError(error);
        return { success: false, error: errorMessage };
    }
}

/**
 * Handle Firebase Auth errors and return user-friendly messages
 */
export function handleAuthError(error) {
    if (!error || !error.code) {
        return 'An unexpected error occurred. Please try again.';
    }

    const errorMessages = {
        'auth/invalid-email': 'The email address is not valid.',
        'auth/email-already-in-use': 'This email is already registered. Please login or use a different email.',
        'auth/user-not-found': 'No account found with this email address.',
        'auth/wrong-password': 'Incorrect password. Please try again.',
        'auth/weak-password': 'Password is too weak. Use at least 8 characters with uppercase and numbers.',
        'auth/user-disabled': 'This account has been disabled. Please contact support.',
        'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
        'auth/operation-not-allowed': 'This operation is not allowed. Please contact support.',
        'auth/network-request-failed': 'Network error. Please check your internet connection.',
        'auth/internal-error': 'A system error occurred. Please try again later.',
        'auth/requires-recent-login': 'This action requires recent login. Please sign in again.',
        'auth/invalid-credential': 'Invalid credentials. Please check your email and password.'
    };

    return errorMessages[error.code] || error.message || 'An unexpected error occurred. Please try again.';
}

/**
 * Get current authenticated user
 */
export function getCurrentUser() {
    return auth.currentUser;
}

/**
 * Get current user's role from session storage
 */
export function getCurrentUserRole() {
    return sessionStorage.getItem(STORAGE_KEYS.USER_ROLE);
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated() {
    return auth.currentUser !== null;
}

/**
 * Subscribe to auth state changes
 */
export function subscribeToAuthState(callback) {
    return onAuthStateChanged(auth, async (user) => {
        if (user) {
            try {
                const userDoc = await getDoc(doc(db, 'users', user.uid));
                const role = userDoc.exists() ? userDoc.data().role : null;
                
                if (role) {
                    sessionStorage.setItem(STORAGE_KEYS.USER_ROLE, role);
                }
                
                callback(user, role);
            } catch (error) {
                console.error('Error fetching user role:', error);
                callback(user, null);
            }
        } else {
            sessionStorage.removeItem(STORAGE_KEYS.USER_ROLE);
            sessionStorage.removeItem(STORAGE_KEYS.SESSION_START);
            callback(null, null);
        }
    });
}

// Export storage keys for use in other modules
export { STORAGE_KEYS };
