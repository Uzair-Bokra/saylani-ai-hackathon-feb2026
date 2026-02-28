# 🚨 QUICK SETUP GUIDE - Firestore Security Rules

## Problem: Users not appearing in Firestore?

This is because **Firestore security rules are blocking writes**. Follow these steps:

---

## ✅ STEP 1: Deploy Firestore Security Rules

### Option A: Via Firebase Console (Easiest)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **saylani-ai-hackathon-feb2026**
3. Click **Firestore Database** in left sidebar
4. Click **Rules** tab at top
5. **Delete all existing rules** and paste this:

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
      let userDoc = get(/databases/$(database)/documents/users/$(request.auth.uid)).data;
      return userDoc != null ? userDoc.role : null;
    }
    
    function isAdmin() {
      return getUserRole() == 'admin';
    }
    
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated() && isOwner(userId);
      allow update: if isAdmin() || (isOwner(userId) && request.resource.data.role == resource.data.role);
      allow delete: if isAdmin();
    }
    
    match /auditLogs/{logId} {
      allow read: if isAuthenticated() && isAdmin();
      allow create: if isAuthenticated();
      allow update, delete: if false;
    }
    
    match /connectionTest/{docId} {
      allow read, write: if isAuthenticated();
    }
    
    match /patients/{patientId} {
      allow read, write: if isAuthenticated();
    }
    
    match /appointments/{appointmentId} {
      allow read, write: if isAuthenticated();
    }
    
    match /prescriptions/{prescriptionId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated() && (isAdmin() || isDoctor());
      allow update, delete: if false;
    }
    
    match /medicalRecords/{recordId} {
      allow read, write: if isAuthenticated();
    }
    
    match /labReports/{reportId} {
      allow read, write: if isAuthenticated();
    }
  }
}
```

6. Click **Publish** button
7. Wait for confirmation message

---

## ✅ STEP 2: Test the Connection

1. Open `debug.html` in your browser (use a local server)
2. Wait for all tests to complete
3. You should see:
   - ✅ Firebase initialized successfully
   - ✅ Firebase Auth is ready
   - ✅ Firestore connection established
   - ✅ Firestore write test passed
   - ✅ Firestore read test passed

4. Use the **Test Signup** form at bottom to create a test user
5. If successful, you'll see a success message with the user UID

---

## ✅ STEP 3: Verify in Firebase Console

1. Go to Firebase Console → **Authentication** → **Users**
   - You should see your test user listed
   
2. Go to Firebase Console → **Firestore Database** → **Data**
   - Expand the **users** collection
   - You should see a document with the user's UID
   - Click on it to see the user data (email, role, etc.)

---

## ✅ STEP 4: Test Main Application

1. Open `signup.html` in your browser
2. Create a new account with:
   - Name: Test Doctor
   - Email: test@doctor.com
   - Password: Test1234
   - Role: Doctor
3. Click "Create Account"
4. You should be redirected to the Doctor Dashboard
5. Check Firebase Console → Firestore → users collection
6. You should see the new user document!

---

## 🔍 Troubleshooting

### Error: "Missing or insufficient permissions"
**Solution:** You haven't published the security rules yet. Go to Step 1.

### Error: "Network error"
**Solution:** Check that you're running on a local server (not file:// protocol)

### Error: "Firebase not initialized"
**Solution:** Check that firebase.js has the correct configuration

### Users appear in Authentication but not Firestore
**Solution:** This confirms it's a security rules issue. Redeploy the rules from Step 1.

---

## 📝 Firestore Collections Structure

After successful signup, you should see:

```
Firestore Database
├── users (collection)
│   └── {user-uid} (document)
│       ├── uid: "abc123..."
│       ├── email: "test@example.com"
│       ├── role: "doctor"
│       ├── displayName: "Test User"
│       ├── createdAt: Timestamp
│       └── ...
└── auditLogs (collection)
    └── {log-id} (document)
        ├── action: "USER_SIGNUP"
        ├── userId: "abc123..."
        └── ...
```

---

## 🎯 Next Steps After Setup

1. ✅ Deploy Firestore security rules
2. ✅ Test with debug.html
3. ✅ Create test user via signup.html
4. ✅ Verify user appears in Firebase Console
5. ✅ Test login flow
6. ✅ Test all role dashboards

---

**Still having issues?** 

1. Open browser console (F12)
2. Look for error messages
3. Check Firebase Console → Firestore → Rules → Simulation tab
4. Test the rule with your user's UID
