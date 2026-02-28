# 🔥 Firebase Console Setup - Step by Step with Screenshots Description

## Issue: "I'm not getting any user email or data in Firebase"

This happens because **Firestore security rules block unauthorized writes by default**.

---

## 🎯 SOLUTION: Deploy These Firestore Rules

### Step-by-Step Instructions:

1. **Open Firebase Console**
   - Go to: https://console.firebase.google.com/
   - Click on your project: `saylani-ai-hackathon-feb2026`

2. **Navigate to Firestore Rules**
   - Left sidebar → Click **Firestore Database**
   - Top tabs → Click **Rules**

3. **Replace All Rules**
   - You'll see default rules that block all writes
   - Select ALL the text in the editor
   - Delete it
   - Copy and paste the rules below

4. **Copy These Exact Rules:**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper: Check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // Helper: Check if user owns this document
    function isOwner(userId) {
      return request.auth.uid == userId;
    }
    
    // Helper: Get user's role from their document
    function getUserRole() {
      let userDoc = get(/databases/$(database)/documents/users/$(request.auth.uid)).data;
      return userDoc != null ? userDoc.role : null;
    }
    
    // Helper: Check if user is admin
    function isAdmin() {
      return getUserRole() == 'admin';
    }
    
    // =========================================
    // USERS COLLECTION - Most Important!
    // =========================================
    match /users/{userId} {
      // Anyone authenticated can read users
      allow read: if isAuthenticated();
      
      // Users can create their own profile
      allow create: if isAuthenticated() && isOwner(userId);
      
      // Admins can update anyone, users can update themselves (but not change role)
      allow update: if isAdmin() || (isOwner(userId) && request.resource.data.role == resource.data.role);
      
      // Only admins can delete users
      allow delete: if isAdmin();
    }
    
    // =========================================
    // AUDIT LOGS - For tracking all actions
    // =========================================
    match /auditLogs/{logId} {
      // Only admins can read audit logs
      allow read: if isAuthenticated() && isAdmin();
      
      // Any authenticated user can create logs (for tracking)
      allow create: if isAuthenticated();
      
      // No one can update or delete audit logs
      allow update, delete: if false;
    }
    
    // =========================================
    // TEST COLLECTION - For debugging
    // =========================================
    match /connectionTest/{docId} {
      allow read, write: if isAuthenticated();
    }
    
    // =========================================
    // OTHER COLLECTIONS (for future features)
    // =========================================
    match /patients/{patientId} {
      allow read, write: if isAuthenticated();
    }
    
    match /appointments/{appointmentId} {
      allow read, write: if isAuthenticated();
    }
    
    match /prescriptions/{prescriptionId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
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

5. **Click Publish**
   - Blue button at top right
   - Wait for "Rules published successfully" message

6. **Verify Rules Are Active**
   - You should see the new rules in the editor
   - Look for `match /users/{userId}` section

---

## ✅ Test It Works

### Method 1: Use the Debug Page

1. Open `debug.html` in your browser (use Live Server or `python -m http.server`)
2. Scroll to "Quick Test Signup"
3. Enter:
   - Email: `test@test.com`
   - Password: `Test1234`
   - Role: Patient
4. Click "Test Signup"
5. You should see: ✅ **Signup Successful!**

### Method 2: Use the Main Signup Page

1. Open `signup.html`
2. Create an account:
   - Name: `Test User`
   - Email: `testuser@example.com`
   - Password: `Test1234`
   - Confirm Password: `Test1234`
   - Role: `Patient`
3. Click "Create Account"
4. You should be redirected to the Patient Dashboard

### Method 3: Check Firebase Console

1. Go to Firebase Console → **Firestore Database** → **Data** tab
2. You should see:
   ```
   📁 users (collection)
     └─ 📄 {some-uid-here} (document)
         ├─ email: "test@test.com"
         ├─ role: "patient"
         ├─ displayName: "Test User"
         └─ ...
   ```

3. Also check **Authentication** → **Users**
   - You should see the user listed there too

---

## 🚨 Common Errors & Solutions

### Error: "Missing or insufficient permissions"
```
Error: 7 [code=permission-denied]: Missing or insufficient permissions.
```
**Cause:** Firestore rules are still blocking writes  
**Solution:** Re-publish the rules from above, make sure you clicked "Publish"

---

### Error: "Network error"
```
Error: Network error (auth/network-request-failed)
```
**Cause:** Running from file:// instead of http://  
**Solution:** Use a local server:
- VS Code: Install "Live Server" extension, right-click HTML → "Open with Live Server"
- Or run: `python -m http.server 8000`
- Then open: `http://localhost:8000/signup.html`

---

### Error: "Firebase not initialized"
**Cause:** firebase.js config is wrong or not loaded  
**Solution:** Check browser console (F12) for errors

---

### Users in Authentication but not Firestore
**Cause:** Security rules blocking Firestore writes  
**Solution:** This is the main issue! Follow Step 1 above to deploy rules.

---

## 📊 What Should Happen After Fix

### When a user signs up:

1. **Firebase Authentication** creates the user
   - Visible in: Console → Authentication → Users
   
2. **Firestore** creates the user document
   - Visible in: Console → Firestore Database → Data → users collection
   
3. **Audit Log** is created
   - Visible in: Console → Firestore Database → Data → auditLogs collection

4. **User is redirected** to their role's dashboard
   - Patient → dashboard/patient.html
   - Doctor → dashboard/doctor.html
   - etc.

---

## 🎯 Quick Checklist

- [ ] Opened Firebase Console
- [ ] Navigated to Firestore → Rules
- [ ] Deleted old rules
- [ ] Pasted new rules
- [ ] Clicked "Publish"
- [ ] Got "Rules published successfully" message
- [ ] Tested signup with debug.html or signup.html
- [ ] Checked Firestore → users collection
- [ ] Saw the user document appear!

---

## 📞 Still Not Working?

1. **Open Browser Console** (F12)
2. **Try to sign up**
3. **Look for the error message**
4. **Common issues:**
   - `permission-denied` → Rules not published correctly
   - `network-error` → Not using a local server
   - `email-already-in-use` → Try a different email
   - `weak-password` → Password needs 8+ chars, uppercase, number

---

**After deploying rules, refresh your signup page and try again!**
