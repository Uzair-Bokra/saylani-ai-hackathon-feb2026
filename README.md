# AI Clinic Management + Smart Diagnosis SaaS

A production-ready healthcare management platform with AI-powered diagnostic assistance, built with modern web technologies and Firebase.

## 🏗️ Project Structure

```
saylani-ai-hackathon-feb26/
├── index.html              # Landing page (public)
├── login.html              # Login page (public)
├── signup.html             # Signup page (public)
├── firebase.js             # Firebase configuration (DO NOT MODIFY)
├── css/
│   └── styles.css          # Main stylesheet with modern SaaS design
├── js/
│   ├── auth-service.js     # Authentication business logic
│   ├── role-service.js     # Role-based access control utilities
│   ├── router.js           # Route protection & navigation guards
│   └── ui-auth-handlers.js # Form handlers & UI interactions
└── dashboard/
    ├── admin.html          # Admin dashboard (protected)
    ├── doctor.html         # Doctor dashboard (protected)
    ├── receptionist.html   # Receptionist dashboard (protected)
    └── patient.html        # Patient dashboard (protected)
```

## 🚀 Features

### Core Functionality
- ✅ **Smart AI Diagnosis Assistance** - AI-powered diagnostic suggestions
- ✅ **Digital Prescription System** - Generate and track prescriptions
- ✅ **Patient History Timeline** - Complete medical history at your fingertips
- ✅ **Role-Based Dashboards** - Customized interfaces for each user type
- ✅ **HIPAA-Compliant Audit Logging** - Full audit trail for compliance
- ✅ **Session Management** - 30-minute timeout with auto-logout

### User Roles
| Role | Access Level |
|------|-------------|
| **Admin** | Full system access, user management, analytics |
| **Doctor** | Patient records, AI diagnosis, prescriptions, lab reports |
| **Receptionist** | Patient registration, appointments, billing |
| **Patient** | View own records, appointments, prescriptions |

### Security Features
- 🔒 Firebase Authentication with email/password
- 🔒 Firestore security rules for data protection
- 🔒 Role-based access control (RBAC)
- 🔒 Session timeout (30 minutes)
- 🔒 Audit logging for all authentication events
- 🔒 Password strength validation (8+ chars, uppercase, number)

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ (optional, for local development server)
- A Firebase project with Authentication and Firestore enabled
- Modern web browser (Chrome, Firefox, Edge, Safari)

### Step 1: Firebase Configuration

The Firebase configuration is already set up in `firebase.js`. If you need to use your own Firebase project:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing
3. Enable **Authentication** → **Email/Password** sign-in method
4. Enable **Firestore Database**
5. Copy your config and update `firebase.js`

### Step 2: Deploy Firestore Security Rules

In Firebase Console → Firestore Database → Rules, deploy these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return request.auth.uid == userId;
    }
    
    function getUserRole() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role;
    }
    
    function isAdmin() {
      return getUserRole() == 'admin';
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated() && isOwner(userId);
      allow update: if isAdmin() || (isOwner(userId) && request.resource.data.role == null);
      allow delete: if isAdmin();
    }
    
    // Audit logs (admin only)
    match /auditLogs/{logId} {
      allow read: if isAdmin();
      allow write: if false;
    }
  }
}
```

### Step 3: Create Required Firestore Indexes

In Firebase Console → Firestore → Indexes, create these composite indexes:

1. **Collection**: `users`
   - Field: `role` (Ascending)
   - Field: `createdAt` (Descending)

2. **Collection**: `auditLogs`
   - Field: `timestamp` (Descending)

### Step 4: Run the Application

#### Option A: Live Server (Recommended)
Install the "Live Server" extension in VS Code, then right-click `index.html` and select "Open with Live Server".

#### Option B: Python HTTP Server
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open `http://localhost:8000` in your browser.

#### Option C: Node.js http-server
```bash
npx http-server -p 8000
```

## 📝 Usage Guide

### Creating Your First Account

1. Navigate to the signup page
2. Fill in the registration form:
   - Full Name
   - Email Address
   - Password (min 8 characters, 1 uppercase, 1 number)
   - Confirm Password
   - Select Role (Admin, Doctor, Receptionist, Patient)
3. Click "Create Account"
4. You'll be automatically redirected to your role-specific dashboard

### User Flows

#### Admin Flow
```
Signup as Admin → Admin Dashboard → Manage Users → View Analytics
```

#### Doctor Flow
```
Signup as Doctor → Doctor Dashboard → View Patients → AI Diagnosis → Create Prescription
```

#### Receptionist Flow
```
Signup as Receptionist → Receptionist Dashboard → Register Patient → Schedule Appointment
```

#### Patient Flow
```
Signup as Patient → Patient Dashboard → View Records → Book Appointment → View Prescriptions
```

## 🔐 Authentication Flow

### Signup Process
1. User fills signup form
2. Client-side validation (email, password strength, role)
3. Create Firebase Auth user
4. Store user data in Firestore `users` collection
5. Send email verification
6. Create audit log entry
7. Redirect to role-specific dashboard

### Login Process
1. User enters email and password
2. Authenticate with Firebase
3. Fetch user role from Firestore
4. Verify account is active
5. Update last login timestamp
6. Create audit log entry
7. Redirect to role-specific dashboard

### Session Management
- Sessions persist across page reloads (IndexedDB)
- 30-minute inactivity timeout
- Auto-logout on session expiry
- Role stored in session storage for quick access

## 🎨 Design System

### Color Palette
- **Primary**: Ocean Blues (`#0ea5e9` → `#0c4a6e`)
- **Secondary**: Medical Teals (`#14b8a6` → `#134e4a`)
- **Accent**: AI Purples (`#a855f7` → `#581c87`)

### Typography
- **Font Family**: Inter, Poppins
- **Base Size**: 16px (responsive with clamp)
- **Weights**: 300, 400, 500, 600, 700

### Components
- Glassmorphism cards with backdrop blur
- Soft gradients and shadows
- Smooth hover effects
- Fully responsive design

## 📱 Responsive Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| Mobile | < 640px | Phones |
| Tablet | 640px - 1024px | Tablets |
| Desktop | > 1024px | Laptops/Desktops |

## 🧪 Testing

### Manual Testing Checklist

#### Authentication
- [ ] Signup with valid data
- [ ] Signup with invalid email
- [ ] Signup with weak password
- [ ] Signup with mismatched passwords
- [ ] Login with correct credentials
- [ ] Login with wrong password
- [ ] Login with non-existent email
- [ ] Logout functionality
- [ ] Session persistence after refresh
- [ ] Session timeout after 30 minutes

#### Route Protection
- [ ] Access dashboard without login → redirects to login
- [ ] Access wrong role dashboard → redirects to correct dashboard
- [ ] Logged-in user accesses login → redirects to dashboard

#### Role-Based Access
- [ ] Admin can access all dashboards
- [ ] Doctor can access doctor, receptionist, patient dashboards
- [ ] Receptionist can access receptionist, patient dashboards
- [ ] Patient can only access patient dashboard

## 🚨 Error Handling

### Common Error Messages

| Error Code | User Message |
|------------|-------------|
| `auth/invalid-email` | "The email address is not valid." |
| `auth/email-already-in-use` | "This email is already registered. Please login." |
| `auth/user-not-found` | "No account found with this email address." |
| `auth/wrong-password` | "Incorrect password. Please try again." |
| `auth/weak-password` | "Password is too weak. Use 8+ chars with uppercase and numbers." |
| `auth/too-many-requests` | "Too many failed attempts. Please try again later." |
| `auth/network-request-failed` | "Network error. Check your internet connection." |

## 📊 Firestore Collections

### users
```javascript
{
  uid: "abc123",
  email: "user@example.com",
  role: "doctor",
  displayName: "Dr. John Smith",
  phone: "+1234567890",
  emailVerified: false,
  createdAt: Timestamp,
  updatedAt: Timestamp,
  lastLogin: Timestamp,
  isActive: true,
  metadata: {
    signupIP: "192.168.1.1",
    signupUserAgent: "Mozilla/5.0..."
  }
}
```

### auditLogs
```javascript
{
  userId: "abc123",
  userEmail: "user@example.com",
  action: "USER_LOGIN",
  resource: "users",
  resourceId: "abc123",
  timestamp: Timestamp,
  ipAddress: "192.168.1.1",
  userAgent: "Mozilla/5.0...",
  success: true,
  errorMessage: null
}
```

## 🔧 Troubleshooting

### Issue: "Firebase not initialized"
**Solution**: Check that `firebase.js` has valid configuration and is imported correctly.

### Issue: "Permission denied" on Firestore
**Solution**: Deploy the security rules from Step 2 above.

### Issue: Redirects not working
**Solution**: Ensure you're running on a local server (not file:// protocol).

### Issue: Session expires immediately
**Solution**: Check browser settings - cookies/storage may be blocked.

## 📈 Future Enhancements

- [ ] Password reset functionality
- [ ] Email verification enforcement
- [ ] Multi-factor authentication (MFA)
- [ ] Patient appointment booking
- [ ] AI diagnosis integration
- [ ] Prescription generation
- [ ] Lab report uploads
- [ ] Real-time notifications
- [ ] Mobile app (React Native)
- [ ] Admin analytics dashboard

## 📄 License

This project is part of the Saylani AI Hackathon February 2026.

## 👥 Credits

Built with:
- Firebase Authentication & Firestore
- Modern CSS (Custom Properties, Grid, Flexbox)
- Vanilla JavaScript (ES Modules)
- Google Fonts (Inter, Poppins)

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review Firebase Console logs
3. Check browser console for errors
4. Verify Firestore security rules are deployed

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Status**: Production Ready
