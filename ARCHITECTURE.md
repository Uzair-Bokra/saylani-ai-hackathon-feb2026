# AI Clinic Management + Smart Diagnosis - Architecture Blueprint

## 📁 1. FOLDER STRUCTURE

```
saylani-ai-hackathon-feb26/
├── index.html                    # Landing page (public)
├── login.html                    # Login page (public)
├── signup.html                   # Signup page (public)
├── style.css                     # Global styles
├── firebase.js                   # Firebase initialization (existing)
├── cloudinary.js                 # Cloudinary config (existing)
│
├── js/
│   ├── auth.js                   # Authentication logic (login, signup, logout)
│   ├── router.js                 # Client-side routing & role-based redirects
│   ├── ui.js                     # UI utilities & DOM helpers
│   ├── firestore-service.js      # Firestore CRUD operations
│   └── validation.js             # Form validation utilities
│
├── dashboard/
│   ├── admin.html                # Admin dashboard (full system access)
│   ├── doctor.html               # Doctor dashboard (patients, prescriptions, AI)
│   ├── receptionist.html         # Receptionist dashboard (appointments, registration)
│   └── patient.html              # Patient dashboard (own records, prescriptions)
│
├── css/
│   └── styles.css                # Main application styles
│
└── assets/
    └── images/                   # Static images (logos, icons)
```

---

## 🔄 2. ROUTING FLOW

### Public Routes (No Authentication Required)
| Route | File | Description |
|-------|------|-------------|
| `/` | `index.html` | Landing page with features, CTA |
| `/login.html` | `login.html` | Login form for all roles |
| `/signup.html` | `signup.html` | Registration with role selection |

### Protected Routes (Authentication Required)
| Route | File | Role | Redirect If Wrong Role |
|-------|------|------|------------------------|
| `/dashboard/admin.html` | `admin.html` | `admin` | → `/dashboard/patient.html` |
| `/dashboard/doctor.html` | `doctor.html` | `doctor` | → `/dashboard/patient.html` |
| `/dashboard/receptionist.html` | `receptionist.html` | `receptionist` | → `/dashboard/patient.html` |
| `/dashboard/patient.html` | `patient.html` | `patient` | Stay (lowest privilege) |

### Redirect Logic (router.js)
```javascript
// Pseudocode for role-based routing
const ROUTE_GUARDS = {
  '/dashboard/admin.html': ['admin'],
  '/dashboard/doctor.html': ['doctor'],
  '/dashboard/receptionist.html': ['receptionist'],
  '/dashboard/patient.html': ['patient', 'doctor', 'admin', 'receptionist']
};

// Flow:
// 1. Check if user is authenticated
// 2. If not → redirect to /login.html
// 3. If yes → fetch user role from Firestore
// 4. Check if role has access to requested route
// 5. If no → redirect to appropriate dashboard
// 6. If yes → allow access
```

---

## 🔐 3. ROLE-BASED ACCESS CONTROL PLAN

### Permission Matrix

| Feature | Admin | Doctor | Receptionist | Patient |
|---------|:-----:|:------:|:------------:|:-------:|
| **User Management** | ✅ Full | ❌ | ❌ | ❌ |
| **View All Patients** | ✅ | ✅ | ✅ (basic info) | ❌ |
| **View Own Records** | ✅ | ✅ | ✅ | ✅ |
| **Create/Edit Patient** | ✅ | ✅ | ✅ | ❌ |
| **Create Appointment** | ✅ | ✅ | ✅ | ✅ (own) |
| **Edit Appointment** | ✅ | ✅ | ✅ | ❌ |
| **Cancel Appointment** | ✅ | ✅ | ✅ | ✅ (own) |
| **View Medical History** | ✅ | ✅ | ❌ | ✅ (own) |
| **Create Prescription** | ✅ | ✅ | ❌ | ❌ |
| **View Prescriptions** | ✅ | ✅ | ❌ | ✅ (own) |
| **AI Diagnosis Tool** | ✅ | ✅ | ❌ | ❌ |
| **Lab Reports Upload** | ✅ | ✅ | ✅ | ❌ |
| **View Lab Reports** | ✅ | ✅ | ❌ | ✅ (own) |
| **System Settings** | ✅ | ❌ | ❌ | ❌ |
| **Analytics Dashboard** | ✅ | ✅ (own patients) | ✅ (appointments) | ❌ |

### Role Storage Strategy
```javascript
// Firestore: users/{uid}
{
  uid: "abc123",
  email: "doctor @clinic.com",
  role: "doctor",           // 'admin' | 'doctor' | 'receptionist' | 'patient'
  displayName: "Dr. Smith",
  phone: "+1234567890",
  createdAt: Timestamp,
  updatedAt: Timestamp,
  isActive: true,
  lastLogin: Timestamp
}
```

---

## 🗄️ 4. FIRESTORE DATA MODEL

### Collection Structure

```
firestore/
├── users/                          # User profiles with roles
│   └── {uid}/
│       ├── uid: string
│       ├── email: string
│       ├── role: string
│       ├── displayName: string
│       ├── phone: string
│       ├── createdAt: timestamp
│       ├── updatedAt: timestamp
│       └── isActive: boolean
│
├── patients/                       # Extended patient profiles
│   └── {patientId}/
│       ├── userId: string          // Reference to users/{uid}
│       ├── firstName: string
│       ├── lastName: string
│       ├── dateOfBirth: timestamp
│       ├── gender: string
│       ├── bloodGroup: string
│       ├── address: string
│       ├── emergencyContact: {name, phone, relationship}
│       ├── insuranceInfo: {provider, policyNumber}
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── medicalRecords/                 # Medical history (subcollection per patient)
│   └── {patientId}/
│       └── records/
│           └── {recordId}/
│               ├── type: string    // 'diagnosis' | 'procedure' | 'note'
│               ├── title: string
│               ├── description: string
│               ├── diagnosedBy: string      // doctor userId
│               ├── diagnosedAt: timestamp
│               ├── icd10Code: string        // Standard diagnosis code
│               ├── severity: string         // 'mild' | 'moderate' | 'severe'
│               ├── attachments: string[]    // Cloudinary URLs
│               └── createdAt: timestamp
│
├── allergies/                      # Patient allergies
│   └── {patientId}/
│       └── items/
│           └── {allergyId}/
│               ├── substance: string
│               ├── reactionType: string
│               ├── severity: string         // 'mild' | 'moderate' | 'severe' | 'life-threatening'
│               ├── diagnosedAt: timestamp
│               └── notes: string
│
├── prescriptions/                  # Prescriptions
│   └── {prescriptionId}/
│       ├── patientId: string
│       ├── patientName: string     // Denormalized for quick display
│       ├── doctorId: string
│       ├── doctorName: string
│       ├── diagnosisId: string     // Reference to medicalRecords
│       ├── medications: [{
│       │   ├── name: string
│       │   ├── dosage: string
│       │   ├── frequency: string
│       │   ├── duration: string
│       │   └── instructions: string
│       │ }]
│       ├── notes: string
│       ├── createdAt: timestamp
│       └── validUntil: timestamp
│
├── appointments/                   # Appointment scheduling
│   └── {appointmentId}/
│       ├── patientId: string
│       ├── patientName: string
│       ├── doctorId: string
│       ├── doctorName: string
│       ├── date: timestamp
│       ├── timeSlot: string        // '09:00-09:30'
│       ├── type: string            // 'checkup' | 'followup' | 'emergency'
│       ├── status: string          // 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show'
│       ├── notes: string
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── labReports/                     # Lab test results
│   └── {reportId}/
│       ├── patientId: string
│       ├── patientName: string
│       ├── orderedBy: string       // doctor userId
│       ├── testType: string
│       ├── testDate: timestamp
│       ├── results: {              // Flexible structure for different tests
│       │   ├── testName: string
│       │   ├── value: string|number
│       │   ├── unit: string
│       │   ├── referenceRange: string
│       │   └── flag: string        // 'normal' | 'high' | 'low' | 'critical'
│       │ }[]
│       ├── fileUrl: string         // Cloudinary PDF/image URL
│       ├── status: string          // 'pending' | 'completed'
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── diagnoses/                      # AI-assisted diagnoses
│   └── {diagnosisId}/
│       ├── patientId: string
│       ├── doctorId: string
│       ├── symptoms: string[]
│       ├── aiSuggestions: [{
│       │   ├── condition: string
│       │   ├── probability: number
│       │   ├── icd10Code: string
│       │   └── reasoning: string
│       │ }]
│       ├── doctorConclusion: string
│       ├── confidence: number
│       ├── createdAt: timestamp
│       └── status: string          // 'draft' | 'finalized'
│
└── auditLogs/                      # System audit trail (admin view)
    └── {logId}/
        ├── userId: string
        ├── action: string
        ├── resource: string
        ├── resourceId: string
        ├── timestamp: timestamp
        └── ipAddress: string
```

### Collection Relationships Diagram

```
users (1) ──────┬────── (1) patients
                │
                │── (M) appointments
                │
                │── (M) prescriptions
                │
                │── (M) diagnoses
                │
patients (1) ───┼────── (M) medicalRecords
                │
                │── (M) allergies
                │
                │── (M) labReports
                │
appointments (M) ──── (1) doctors (users)
                │
prescriptions (M) ─── (1) doctors (users)
                │
diagnoses (M) ────── (1) doctors (users)
```

---

## 🔑 5. AUTHENTICATION FLOW

### Signup Flow
```
┌─────────────────┐
│  signup.html    │
│  - Email        │
│  - Password     │
│  - Role Select  │
│  - Basic Info   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  auth.js        │
│  createUser()   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Firestore      │
│  users/{uid}    │
│  + role data    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  router.js      │
│  Role-based     │
│  redirect       │
└─────────────────┘
```

### Login Flow
```
┌─────────────────┐
│  login.html     │
│  - Email        │
│  - Password     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  auth.js        │
│  signIn()       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Firestore      │
│  Get user role  │
│  users/{uid}    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  router.js      │
│  Role-based     │
│  redirect       │
└─────────────────┘
```

### Logout Flow
```
┌─────────────────┐
│  Any Page       │
│  Logout Button  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  auth.js        │
│  signOut()      │
│  Clear local    │
│  storage        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  router.js      │
│  Redirect to    │
│  index.html     │
└─────────────────┘
```

### Auth State Management (auth.js)
```javascript
// Global auth state
let currentUser = null;
let userRole = null;

// Auth state listener
onAuthStateChanged(auth, async (user) => {
  if (user) {
    currentUser = user;
    // Fetch role from Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    userRole = userDoc.data()?.role;
    
    // Store in sessionStorage for quick access
    sessionStorage.setItem('userRole', userRole);
    
    // Redirect if on public page
    if (isPublicRoute()) {
      redirectToDashboard(userRole);
    }
  } else {
    currentUser = null;
    userRole = null;
    sessionStorage.removeItem('userRole');
    
    // Redirect if on protected page
    if (isProtectedRoute()) {
      window.location.href = '/login.html';
    }
  }
});
```

---

## 🛡️ 6. FIRESTORE SECURITY RULES

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return request.auth.uid == userId;
    }
    
    function hasRole(role) {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == role;
    }
    
    function isAdmin() {
      return hasRole('admin');
    }
    
    function isDoctor() {
      return hasRole('doctor') || isAdmin();
    }
    
    function isReceptionist() {
      return hasRole('receptionist') || isAdmin();
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if isAuthenticated() && (isOwner(userId) || isAdmin() || isDoctor());
      allow write: if isOwner(userId) && request.resource.data.role == null; // Can't change own role
      allow update: if isAdmin(); // Only admin can update user roles
    }
    
    // Patients collection
    match /patients/{patientId} {
      allow read: if isAuthenticated() && (
        isOwner(resource.data.userId) || 
        isDoctor() || 
        isReceptionist() ||
        isAdmin()
      );
      allow create: if isDoctor() || isReceptionist() || isAdmin();
      allow update: if isDoctor() || isReceptionist() || isAdmin();
    }
    
    // Medical records (subcollection)
    match /patients/{patientId}/records/{recordId} {
      allow read: if isAuthenticated() && (
        get(/databases/$(database)/documents/patients/$(patientId)).data.userId == request.auth.uid ||
        isDoctor() ||
        isAdmin()
      );
      allow write: if isDoctor() || isAdmin();
    }
    
    // Appointments
    match /appointments/{appointmentId} {
      allow read: if isAuthenticated() && (
        resource.data.patientId == request.auth.uid ||
        resource.data.doctorId == request.auth.uid ||
        isReceptionist() ||
        isAdmin()
      );
      allow create: if isAuthenticated();
      allow update: if isDoctor() || isReceptionist() || isAdmin() || 
                    (isOwner(resource.data.patientId) && 
                     request.resource.data.status in ['cancelled']);
    }
    
    // Prescriptions
    match /prescriptions/{prescriptionId} {
      allow read: if isAuthenticated() && (
        resource.data.patientId == request.auth.uid ||
        isDoctor() ||
        isAdmin()
      );
      allow create: if isDoctor() || isAdmin();
      allow update: if false; // Immutable after creation
    }
    
    // Lab reports
    match /labReports/{reportId} {
      allow read: if isAuthenticated() && (
        resource.data.patientId == request.auth.uid ||
        isDoctor() ||
        isReceptionist() ||
        isAdmin()
      );
      allow create: if isDoctor() || isReceptionist() || isAdmin();
      allow update: if isDoctor() || isAdmin();
    }
    
    // AI Diagnoses
    match /diagnoses/{diagnosisId} {
      allow read: if isAuthenticated() && (
        resource.data.patientId == request.auth.uid ||
        resource.data.doctorId == request.auth.uid ||
        isAdmin()
      );
      allow create: if isDoctor() || isAdmin();
      allow update: if resource.data.doctorId == request.auth.uid || isAdmin();
    }
    
    // Audit logs (admin only)
    match /auditLogs/{logId} {
      allow read: if isAdmin();
      allow write: if false; // Only server-side functions can write
    }
  }
}
```

---

## 📊 7. INDEXING STRATEGY

### Required Composite Indexes

```javascript
// appointments/
// Query: Get appointments by doctor and date
CREATE INDEX idx_appointments_doctor_date 
ON appointments(doctorId, date ASC);

// Query: Get appointments by patient and status
CREATE INDEX idx_appointments_patient_status 
ON appointments(patientId, status ASC);

// Query: Get appointments by date and status
CREATE INDEX idx_appointments_date_status 
ON appointments(date ASC, status ASC);

// prescriptions/
// Query: Get prescriptions by patient
CREATE INDEX idx_prescriptions_patient 
ON prescriptions(patientId, createdAt DESC);

// Query: Get prescriptions by doctor
CREATE INDEX idx_prescriptions_doctor 
ON prescriptions(doctorId, createdAt DESC);

// labReports/
// Query: Get lab reports by patient and status
CREATE INDEX idx_labreports_patient_status 
ON labReports(patientId, status ASC);

// medicalRecords/ (subcollection)
// Query: Get records by patient and date
CREATE INDEX idx_medicalrecords_date 
ON medicalRecords(diagnosedAt DESC);

// diagnoses/
// Query: Get diagnoses by doctor and patient
CREATE INDEX idx_diagnoses_doctor_patient 
ON diagnoses(doctorId, patientId, createdAt DESC);
```

---

## 📝 8. VALIDATION RULES

### Client-Side Validation (validation.js)
```javascript
const VALIDATION_RULES = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Invalid email format'
  },
  password: {
    minLength: 8,
    requireUppercase: true,
    requireNumber: true,
    message: 'Password must be 8+ chars with uppercase and number'
  },
  phone: {
    pattern: /^\+?[\d\s-]{10,15}$/,
    message: 'Invalid phone number'
  },
  dateOfBirth: {
    maxDate: new Date(),
    minDate: new Date('1900-01-01'),
    message: 'Invalid date of birth'
  },
  bloodGroup: {
    allowed: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    message: 'Invalid blood group'
  },
  appointmentTimeSlot: {
    pattern: /^\d{2}:\d{2}-\d{2}:\d{2}$/,
    message: 'Time slot must be HH:MM-HH:MM format'
  }
};
```

### Server-Side Validation (Firestore Rules + Cloud Functions)
- All timestamps must be server-generated
- Role changes require admin privileges
- Medical records are immutable after 24 hours (audit trail)
- Prescriptions cannot be modified after creation

---

## 📜 9. VERSIONING & AUDIT STRATEGY

### Record Versioning
```javascript
// For critical records (medicalRecords, prescriptions, diagnoses)
{
  // Current record
  id: "rec123",
  patientId: "pat456",
  // ... data fields
  version: 2,
  createdAt: Timestamp,
  updatedAt: Timestamp,
  
  // Version history reference
  versionHistory: [
    { version: 1, snapshotRef: "snap789", changedAt: Timestamp, changedBy: "user123" },
    { version: 2, snapshotRef: "snap790", changedAt: Timestamp, changedBy: "user456" }
  ]
}

// Snapshots subcollection
match /{collection}/{docId}/snapshots/{snapshotId} {
  // Immutable historical snapshots
}
```

### Audit Logging
```javascript
// Every write operation triggers audit log
{
  userId: "user123",
  action: "UPDATE",           // CREATE | UPDATE | DELETE | VIEW
  resource: "prescriptions",
  resourceId: "rx789",
  changes: {                  // For UPDATE actions
    before: { status: "draft" },
    after: { status: "finalized" }
  },
  timestamp: Timestamp,
  ipAddress: "192.168.1.1",
  userAgent: "Mozilla/5.0..."
}
```

---

## 🔒 10. SECURITY CONSIDERATIONS

### Data Protection
| Concern | Mitigation |
|---------|------------|
| PII Storage | Encrypt sensitive fields at rest (Firestore default) |
| Data in Transit | HTTPS enforced, Firebase SSL |
| Access Control | Firestore Security Rules + Role checks |
| Audit Trail | All writes logged to auditLogs collection |
| Session Management | Firebase Auth tokens with expiration |
| File Uploads | Cloudinary with signed URLs, access controls |

### HIPAA/GDPR Considerations
- ✅ Data minimization (only collect necessary data)
- ✅ Access logging (auditLogs collection)
- ✅ Right to access (export functionality)
- ⚠️ Data encryption at rest (use Firebase App Check + additional encryption for sensitive fields)
- ⚠️ Data retention policies (implement cleanup Cloud Functions)

### Recommendations for Production
1. Enable **Firebase App Check** to prevent unauthorized API access
2. Implement **field-level encryption** for sensitive medical data
3. Add **rate limiting** via Cloud Functions
4. Set up **automated backups** via Firebase Extensions
5. Implement **data export** functionality for compliance
6. Add **session timeout** with automatic logout

---

## 🚀 11. SCALABILITY CONSIDERATIONS

### For 10,000+ Patients
| Strategy | Implementation |
|----------|----------------|
| **Query Optimization** | Use composite indexes, limit result sets |
| **Pagination** | Cursor-based pagination for all lists |
| **Data Partitioning** | Subcollections per patient for medical records |
| **Caching** | Client-side caching with localStorage for static data |
| **Batch Operations** | Use Firestore batch writes for bulk operations |
| **Read Reduction** | Denormalize frequently accessed data (patientName in appointments) |

### Estimated Document Counts at Scale
| Collection | 1,000 Patients | 10,000 Patients |
|------------|----------------|-----------------|
| users | 1,000 | 10,000 |
| patients | 1,000 | 10,000 |
| medicalRecords | 5,000 | 50,000 |
| appointments | 3,000 | 30,000 |
| prescriptions | 2,000 | 20,000 |
| labReports | 1,500 | 15,000 |
| auditLogs | 50,000 | 500,000 |

---

## 📋 12. IMPLEMENTATION CHECKLIST

### Phase 1: Foundation
- [ ] Create folder structure
- [ ] Implement auth.js (login, signup, logout)
- [ ] Implement router.js (route guards, redirects)
- [ ] Create login.html and signup.html
- [ ] Set up Firestore Security Rules

### Phase 2: Dashboards
- [ ] Create patient.html dashboard
- [ ] Create doctor.html dashboard
- [ ] Create receptionist.html dashboard
- [ ] Create admin.html dashboard
- [ ] Implement role-based UI components

### Phase 3: Core Features
- [ ] Patient registration (receptionist)
- [ ] Appointment scheduling
- [ ] Medical records management
- [ ] Prescription creation
- [ ] Lab reports upload/view

### Phase 4: Advanced Features
- [ ] AI diagnosis integration
- [ ] Analytics dashboards
- [ ] Audit log viewer
- [ ] Data export functionality

### Phase 5: Hardening
- [ ] Input validation everywhere
- [ ] Error handling
- [ ] Loading states
- [ ] Offline support considerations
- [ ] Performance optimization

---

## 📞 QUICK REFERENCE

### Role Redirect Map
```
admin       → /dashboard/admin.html
doctor      → /dashboard/doctor.html
receptionist→ /dashboard/receptionist.html
patient     → /dashboard/patient.html
```

### Key Firestore Paths
```
User Profile:     users/{uid}
Patient Profile:  patients/{patientId}
Appointments:     appointments/{appointmentId}
Prescriptions:    prescriptions/{prescriptionId}
Medical Records:  patients/{patientId}/records/{recordId}
Lab Reports:      labReports/{reportId}
```

### Auth State Keys (sessionStorage)
```
userRole          → Current user's role
lastRedirect      → Last attempted protected route
```

---

*Architecture Version: 1.0*
*Last Updated: 2026-03-01*
*Designed for: Saylani AI Hackathon - AI Clinic Management System*
