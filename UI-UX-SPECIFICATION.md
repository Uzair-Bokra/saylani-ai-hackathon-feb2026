# UI/UX Specification Document
## AI Clinic Management + Smart Diagnosis
### 2026 SaaS Design System

---

## 1. Color Palette

### Primary Colors
```css
--color-primary-50: #e0f2fe;      /* Lightest blue - backgrounds */
--color-primary-100: #bae6fd;     /* Light blue - hover states */
--color-primary-200: #7dd3fc;     /* Sky blue - accents */
--color-primary-300: #38bdf8;     /* Bright blue - secondary actions */
--color-primary-400: #0ea5e9;     /* Primary blue - links */
--color-primary-500: #0284c7;     /* Main primary - buttons */
--color-primary-600: #0369a1;     /* Primary dark - hover */
--color-primary-700: #075985;     /* Primary darker - active */
--color-primary-800: #0c4a6e;     /* Deep blue - text */
--color-primary-900: #082f49;     /* Darkest blue - headings */
```

### Secondary Colors (Teal/Medical)
```css
--color-secondary-50: #f0fdfa;    /* Lightest teal */
--color-secondary-100: #ccfbf1;   /* Light teal */
--color-secondary-200: #99f6e4;   /* Mint */
--color-secondary-300: #5eead4;   /* Teal accent */
--color-secondary-400: #2dd4bf;   /* Bright teal */
--color-secondary-500: #14b8a6;   /* Main teal - success states */
--color-secondary-600: #0d9488;   /* Teal dark */
--color-secondary-700: #0f766e;   /* Teal darker */
--color-secondary-800: #115e59;   /* Deep teal */
--color-secondary-900: #134e4a;   /* Darkest teal */
```

### Accent Colors (Purple - AI/Tech)
```css
--color-accent-50: #faf5ff;       /* Lightest purple */
--color-accent-100: #f3e8ff;      /* Light purple */
--color-accent-200: #e9d5ff;      /* Lavender */
--color-accent-300: #d8b4fe;      /* Light violet */
--color-accent-400: #c084fc;      /* Violet */
--color-accent-500: #a855f7;      /* Main purple - AI features */
--color-accent-600: #9333ea;      /* Purple dark */
--color-accent-700: #7e22ce;      /* Purple darker */
--color-accent-800: #6b21a8;      /* Deep purple */
--color-accent-900: #581c87;      /* Darkest purple */
```

### Neutral Colors
```css
--color-neutral-0: #ffffff;       /* Pure white */
--color-neutral-50: #f8fafc;      /* Off-white - backgrounds */
--color-neutral-100: #f1f5f9;     /* Light gray - borders */
--color-neutral-200: #e2e8f0;     /* Gray - disabled states */
--color-neutral-300: #cbd5e1;     /* Medium gray - placeholders */
--color-neutral-400: #94a3b8;     /* Gray - secondary text */
--color-neutral-500: #64748b;     /* Medium dark gray */
--color-neutral-600: #475569;     /* Dark gray - body text */
--color-neutral-700: #334155;     /* Darker gray */
--color-neutral-800: #1e293b;     /* Near black - headings */
--color-neutral-900: #0f172a;     /* Almost black */
--color-neutral-950: #020617;     /* Pure black alternative */
```

### Semantic Colors
```css
--color-success-light: #dcfce7;   /* Success backgrounds */
--color-success: #22c55e;         /* Success indicators */
--color-success-dark: #15803d;    /* Success dark */

--color-warning-light: #fef9c3;   /* Warning backgrounds */
--color-warning: #eab308;         /* Warning indicators */
--color-warning-dark: #a16207;    /* Warning dark */

--color-error-light: #fee2e2;     /* Error backgrounds */
--color-error: #ef4444;           /* Error indicators */
--color-error-dark: #b91c1c;      /* Error dark */

--color-info-light: #dbeafe;      /* Info backgrounds */
--color-info: #3b82f6;            /* Info indicators */
--color-info-dark: #1d4ed8;       /* Info dark */
```

### Gradient Definitions
```css
--gradient-primary: linear-gradient(135deg, #0284c7 0%, #14b8a6 100%);
--gradient-secondary: linear-gradient(135deg, #0ea5e9 0%, #a855f7 100%);
--gradient-accent: linear-gradient(135deg, #a855f7 0%, #ec4899 100%);
--gradient-hero: linear-gradient(135deg, #082f49 0%, #0c4a6e 50%, #134e4a 100%);
--gradient-glass: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
--gradient-card: linear-gradient(145deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%);
```

---

## 2. Typography

### Font Families
```css
/* Primary Font - Inter (Modern, Clean, Highly Readable) */
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 
                'Helvetica Neue', Arial, sans-serif;

/* Secondary Font - Poppins (Headings, Display) */
--font-display: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
                'Helvetica Neue', Arial, sans-serif;

/* Monospace - Code, Technical Data */
--font-mono: 'JetBrains Mono', 'Fira Code', 'Consolas', 'Monaco', monospace;
```

### Type Scale (Mobile-First, using clamp for responsiveness)
```css
/* Display - Hero Headlines */
--text-display-xl: clamp(3rem, 8vw, 6rem);      /* 48px - 96px */
--text-display-lg: clamp(2.5rem, 6vw, 4rem);    /* 40px - 64px */
--text-display-md: clamp(2rem, 5vw, 3rem);      /* 32px - 48px */

/* Headings */
--text-heading-xl: clamp(1.75rem, 4vw, 2.5rem); /* 28px - 40px */
--text-heading-lg: clamp(1.5rem, 3.5vw, 2rem);  /* 24px - 32px */
--text-heading-md: clamp(1.25rem, 3vw, 1.5rem); /* 20px - 24px */
--text-heading-sm: clamp(1.125rem, 2.5vw, 1.25rem); /* 18px - 20px */

/* Body */
--text-body-lg: clamp(1.125rem, 2vw, 1.25rem);  /* 18px - 20px */
--text-body-md: clamp(1rem, 1.5vw, 1rem);       /* 16px */
--text-body-sm: clamp(0.875rem, 1.2vw, 0.875rem); /* 14px */
--text-body-xs: clamp(0.75rem, 1vw, 0.75rem);   /* 12px */

/* Labels & UI */
--text-label: clamp(0.75rem, 1vw, 0.875rem);    /* 12px - 14px */
--text-button: clamp(0.875rem, 1.2vw, 1rem);    /* 14px - 16px */
--text-caption: clamp(0.75rem, 1vw, 0.875rem);  /* 12px - 14px */
```

### Font Weights
```css
--font-weight-light: 300;
--font-weight-regular: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
--font-weight-extrabold: 800;
```

### Line Heights
```css
--line-height-tight: 1.2;    /* Headings */
--line-height-snug: 1.375;   /* Subheadings */
--line-height-normal: 1.5;   /* Body text */
--line-height-relaxed: 1.625; /* Long-form content */
--line-height-loose: 1.75;   /* Very readable content */
```

### Letter Spacing
```css
--tracking-tighter: -0.05em;
--tracking-tight: -0.025em;
--tracking-normal: 0;
--tracking-wide: 0.025em;
--tracking-wider: 0.05em;
--tracking-widest: 0.1em;
```

---

## 3. Spacing System

### Base Unit: 4px
```css
--space-0: 0;
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
--space-24: 6rem;     /* 96px */
--space-32: 8rem;     /* 128px */
```

### Section Spacing
```css
--section-padding-mobile: var(--space-12);
--section-padding-tablet: var(--space-16);
--section-padding-desktop: var(--space-24);
```

---

## 4. Component Design Patterns

### 4.1 Buttons

#### Base Button Styles
```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  font-family: var(--font-primary);
  font-size: var(--text-button);
  font-weight: var(--font-weight-medium);
  line-height: 1.5;
  text-decoration: none;
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
  min-width: 44px;
}

.btn:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
```

#### Button Variants
```css
/* Primary Button */
.btn--primary {
  background: var(--gradient-primary);
  color: var(--color-neutral-0);
  border-color: transparent;
  box-shadow: 0 4px 14px rgba(2, 132, 199, 0.4);
}

.btn--primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(2, 132, 199, 0.5);
}

.btn--primary:active {
  transform: translateY(0);
}

/* Secondary Button */
.btn--secondary {
  background: var(--color-neutral-0);
  color: var(--color-primary-600);
  border-color: var(--color-primary-200);
}

.btn--secondary:hover {
  background: var(--color-primary-50);
  border-color: var(--color-primary-300);
}

/* Ghost Button */
.btn--ghost {
  background: transparent;
  color: var(--color-primary-600);
  border-color: transparent;
}

.btn--ghost:hover {
  background: var(--color-primary-50);
}

/* Glass Button (for hero sections) */
.btn--glass {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: var(--color-neutral-0);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn--glass:hover {
  background: rgba(255, 255, 255, 0.25);
}

/* Button Sizes */
.btn--sm {
  padding: var(--space-2) var(--space-4);
  font-size: var(--text-body-sm);
  min-height: 36px;
}

.btn--lg {
  padding: var(--space-4) var(--space-8);
  font-size: var(--text-body-lg);
  min-height: 52px;
}

.btn--xl {
  padding: var(--space-5) var(--space-10);
  font-size: var(--text-body-lg);
  min-height: 60px;
}
```

### 4.2 Form Elements

#### Input Fields
```css
.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.form-label {
  font-family: var(--font-primary);
  font-size: var(--text-label);
  font-weight: var(--font-weight-medium);
  color: var(--color-neutral-700);
}

.form-input {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  font-family: var(--font-primary);
  font-size: var(--text-body-md);
  color: var(--color-neutral-800);
  background: var(--color-neutral-0);
  border: 2px solid var(--color-neutral-200);
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
}

.form-input::placeholder {
  color: var(--color-neutral-400);
}

.form-input:hover {
  border-color: var(--color-neutral-300);
}

.form-input:focus {
  outline: none;
  border-color: var(--color-primary-500);
  box-shadow: 0 0 0 4px rgba(2, 132, 199, 0.1);
}

.form-input:disabled {
  background: var(--color-neutral-100);
  cursor: not-allowed;
}

/* Floating Label Variant */
.form-input--floating {
  position: relative;
}

.form-input--floating .form-input {
  padding-top: var(--space-5);
  padding-bottom: var(--space-2);
}

.form-input--floating .form-label {
  position: absolute;
  left: var(--space-4);
  top: 50%;
  transform: translateY(-50%);
  transition: all 0.2s ease;
  pointer-events: none;
  color: var(--color-neutral-400);
}

.form-input--floating .form-input:focus + .form-label,
.form-input--floating .form-input:not(:placeholder-shown) + .form-label {
  top: var(--space-2);
  font-size: var(--text-body-xs);
  color: var(--color-primary-600);
}

/* Select Dropdown */
.form-select {
  appearance: none;
  background-image: url("data:image/svg+xml,...");
  background-repeat: no-repeat;
  background-position: right var(--space-3) center;
  background-size: 20px;
  padding-right: var(--space-12);
}

/* Error States */
.form-input--error {
  border-color: var(--color-error);
}

.form-input--error:focus {
  box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
}

.form-error-message {
  font-size: var(--text-body-sm);
  color: var(--color-error);
  display: flex;
  align-items: center;
  gap: var(--space-1);
}
```

### 4.3 Cards

#### Base Card
```css
.card {
  background: var(--color-neutral-0);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-neutral-100);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  overflow: hidden;
}

.card:hover {
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  transform: translateY(-4px);
}

/* Glass Card */
.card--glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Feature Card */
.card--feature {
  padding: var(--space-8);
  text-align: center;
  background: var(--gradient-card);
}

.card--feature .card__icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--space-4);
  background: var(--gradient-primary);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-neutral-0);
}

.card--feature .card__title {
  font-family: var(--font-display);
  font-size: var(--text-heading-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-neutral-800);
  margin-bottom: var(--space-2);
}

.card--feature .card__description {
  font-size: var(--text-body-md);
  color: var(--color-neutral-600);
  line-height: var(--line-height-relaxed);
}
```

### 4.4 Navigation

#### Sidebar Navigation
```css
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 280px;
  background: var(--color-neutral-900);
  color: var(--color-neutral-0);
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease;
  z-index: 1000;
}

.sidebar__header {
  padding: var(--space-6);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar__logo {
  font-family: var(--font-display);
  font-size: var(--text-heading-md);
  font-weight: var(--font-weight-bold);
  color: var(--color-neutral-0);
}

.sidebar__nav {
  flex: 1;
  padding: var(--space-4);
  overflow-y: auto;
}

.sidebar__item {
  margin-bottom: var(--space-1);
}

.sidebar__link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-body-md);
  color: var(--color-neutral-400);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
}

.sidebar__link:hover,
.sidebar__link--active {
  background: rgba(255, 255, 255, 0.1);
  color: var(--color-neutral-0);
}

.sidebar__link svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.sidebar__footer {
  padding: var(--space-4);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

/* Mobile Sidebar */
@media (max-width: 1024px) {
  .sidebar {
    transform: translateX(-100%);
  }
  
  .sidebar--open {
    transform: translateX(0);
  }
}
```

#### Top Bar
```css
.topbar {
  position: sticky;
  top: 0;
  height: 64px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-neutral-100);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-6);
  z-index: 100;
}

.topbar__left {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.topbar__menu-btn {
  display: none;
  background: none;
  border: none;
  padding: var(--space-2);
  cursor: pointer;
  color: var(--color-neutral-600);
}

@media (max-width: 1024px) {
  .topbar__menu-btn {
    display: flex;
  }
}

.topbar__right {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.topbar__user {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: background 0.2s ease;
}

.topbar__user:hover {
  background: var(--color-neutral-100);
}

.topbar__avatar {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  background: var(--gradient-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-neutral-0);
  font-weight: var(--font-weight-semibold);
  font-size: var(--text-body-sm);
}

.topbar__name {
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-neutral-700);
}
```

### 4.5 Hero Section
```css
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-16) var(--space-6);
  background: var(--gradient-hero);
  overflow: hidden;
}

.hero__background {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.hero__gradient-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
  animation: float 20s ease-in-out infinite;
}

.hero__gradient-orb--1 {
  width: 600px;
  height: 600px;
  background: var(--color-primary-500);
  top: -200px;
  left: -200px;
}

.hero__gradient-orb--2 {
  width: 500px;
  height: 500px;
  background: var(--color-secondary-500);
  bottom: -150px;
  right: -150px;
  animation-delay: -5s;
}

.hero__gradient-orb--3 {
  width: 400px;
  height: 400px;
  background: var(--color-accent-500);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: -10s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(50px, -50px) scale(1.1); }
  50% { transform: translate(-30px, 30px) scale(0.95); }
  75% { transform: translate(40px, 20px) scale(1.05); }
}

.hero__content {
  position: relative;
  max-width: 900px;
  text-align: center;
  z-index: 1;
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-full);
  font-size: var(--text-body-sm);
  color: var(--color-neutral-0);
  margin-bottom: var(--space-6);
}

.hero__title {
  font-family: var(--font-display);
  font-size: var(--text-display-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-neutral-0);
  line-height: var(--line-height-tight);
  margin-bottom: var(--space-6);
  letter-spacing: var(--tracking-tight);
}

.hero__subtitle {
  font-size: var(--text-body-lg);
  color: rgba(255, 255, 255, 0.8);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-10);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero__actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}
```

### 4.6 Features Section
```css
.features {
  padding: var(--section-padding-desktop) var(--space-6);
  background: var(--color-neutral-50);
}

.features__header {
  text-align: center;
  max-width: 700px;
  margin: 0 auto var(--space-16);
}

.features__eyebrow {
  font-size: var(--text-label);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary-600);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
  margin-bottom: var(--space-3);
}

.features__title {
  font-family: var(--font-display);
  font-size: var(--text-heading-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-neutral-800);
  margin-bottom: var(--space-4);
}

.features__description {
  font-size: var(--text-body-lg);
  color: var(--color-neutral-600);
  line-height: var(--line-height-relaxed);
}

.features__grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: var(--space-8);
  max-width: 1200px;
  margin: 0 auto;
}

@media (min-width: 640px) {
  .features__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .features__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### 4.7 Auth Pages (Login/Signup)
```css
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-8) var(--space-6);
  background: var(--gradient-hero);
  position: relative;
  overflow: hidden;
}

.auth-page::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,...");
  opacity: 0.05;
}

.auth-card {
  position: relative;
  width: 100%;
  max-width: 440px;
  padding: var(--space-10);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--radius-2xl);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2);
}

.auth-card__header {
  text-align: center;
  margin-bottom: var(--space-8);
}

.auth-card__logo {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--space-4);
  background: var(--gradient-primary);
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-neutral-0);
}

.auth-card__title {
  font-family: var(--font-display);
  font-size: var(--text-heading-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-neutral-800);
  margin-bottom: var(--space-2);
}

.auth-card__subtitle {
  font-size: var(--text-body-md);
  color: var(--color-neutral-500);
}

.auth-card__form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.auth-card__divider {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin: var(--space-6) 0;
  color: var(--color-neutral-400);
  font-size: var(--text-body-sm);
}

.auth-card__divider::before,
.auth-card__divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--color-neutral-200);
}

.auth-card__footer {
  text-align: center;
  margin-top: var(--space-6);
  font-size: var(--text-body-sm);
  color: var(--color-neutral-600);
}

.auth-card__footer a {
  color: var(--color-primary-600);
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
}

.auth-card__footer a:hover {
  text-decoration: underline;
}

/* Error Display */
.auth-card__error {
  padding: var(--space-3) var(--space-4);
  background: var(--color-error-light);
  border: 1px solid var(--color-error);
  border-radius: var(--radius-md);
  color: var(--color-error-dark);
  font-size: var(--text-body-sm);
  margin-bottom: var(--space-4);
  display: none;
}

.auth-card__error--visible {
  display: block;
}

/* Loading State */
.auth-card__loading {
  position: relative;
  pointer-events: none;
}

.auth-card__loading::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn--loading {
  position: relative;
  color: transparent;
}

.btn--loading::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  border: 2px solid transparent;
  border-top-color: currentColor;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

### 4.8 Dashboard Layout
```css
.dashboard {
  display: flex;
  min-height: 100vh;
  background: var(--color-neutral-50);
}

.dashboard__sidebar {
  /* See sidebar styles above */
}

.dashboard__main {
  flex: 1;
  margin-left: 280px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

@media (max-width: 1024px) {
  .dashboard__main {
    margin-left: 0;
  }
}

.dashboard__content {
  flex: 1;
  padding: var(--space-8);
}

.dashboard__header {
  margin-bottom: var(--space-8);
}

.dashboard__welcome {
  font-family: var(--font-display);
  font-size: var(--text-heading-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-neutral-800);
  margin-bottom: var(--space-2);
}

.dashboard__subtitle {
  font-size: var(--text-body-lg);
  color: var(--color-neutral-500);
}

/* Dashboard Cards Grid */
.dashboard__grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: var(--space-6);
}

@media (min-width: 768px) {
  .dashboard__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .dashboard__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1280px) {
  .dashboard__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Stat Card */
.stat-card {
  padding: var(--space-6);
  background: var(--color-neutral-0);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-neutral-100);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.stat-card__icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-4);
}

.stat-card__icon--primary {
  background: var(--color-primary-100);
  color: var(--color-primary-600);
}

.stat-card__icon--success {
  background: var(--color-success-light);
  color: var(--color-success-dark);
}

.stat-card__icon--warning {
  background: var(--color-warning-light);
  color: var(--color-warning-dark);
}

.stat-card__icon--accent {
  background: var(--color-accent-100);
  color: var(--color-accent-600);
}

.stat-card__value {
  font-family: var(--font-display);
  font-size: var(--text-heading-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-neutral-800);
  margin-bottom: var(--space-1);
}

.stat-card__label {
  font-size: var(--text-body-sm);
  color: var(--color-neutral-500);
}

.stat-card__change {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  margin-top: var(--space-3);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-medium);
}

.stat-card__change--positive {
  color: var(--color-success);
}

.stat-card__change--negative {
  color: var(--color-error);
}
```

---

## 5. Border Radius System

```css
--radius-none: 0;
--radius-sm: 0.25rem;    /* 4px */
--radius-md: 0.5rem;     /* 8px */
--radius-lg: 0.75rem;    /* 12px */
--radius-xl: 1rem;       /* 16px */
--radius-2xl: 1.5rem;    /* 24px */
--radius-full: 9999px;   /* Pill/Circle */
```

---

## 6. Shadow System

```css
--shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04);
--shadow-2xl: 0 25px 50px rgba(0, 0, 0, 0.25);
--shadow-inner: inset 0 2px 4px rgba(0, 0, 0, 0.06);
--shadow-glow-primary: 0 0 20px rgba(2, 132, 199, 0.5);
--shadow-glow-success: 0 0 20px rgba(34, 197, 94, 0.5);
```

---

## 7. CSS Class Naming Convention (BEM)

### Block Element Modifier Pattern
```css
/* Block - standalone entity */
.card { }

/* Element - part of a block, separated by double underscore */
.card__header { }
.card__body { }
.card__footer { }
.card__title { }
.card__image { }

/* Modifier - changes appearance/behavior, separated by double dash */
.card--featured { }
.card--compact { }
.card--glass { }
.card__title--large { }
```

### Component Naming Examples
```
/* Buttons */
.btn
btn--primary
btn--secondary
btn--ghost
btn--glass
btn--sm
btn--lg
btn--loading
btn--disabled

/* Forms */
.form-group
form-group--inline
form-label
form-input
form-input--error
form-input--floating
form-select
form-checkbox
form-error-message
form-helper-text

/* Navigation */
.sidebar
sidebar__header
sidebar__logo
sidebar__nav
sidebar__item
sidebar__link
sidebar__link--active
sidebar__footer

.topbar
topbar__left
topbar__right
topbar__menu-btn
topbar__user
topbar__avatar
topbar__name

/* Cards */
.card
card--glass
card--feature
card--stat
card__icon
card__title
card__description
card__action

/* Hero */
.hero
hero__background
hero__gradient-orb
hero__content
hero__badge
hero__title
hero__subtitle
hero__actions

/* Features */
.features
features__header
features__eyebrow
features__title
features__description
features__grid

/* Auth */
.auth-page
auth-card
auth-card__header
auth-card__logo
auth-card__title
auth-card__subtitle
auth-card__form
auth-card__error
auth-card__loading
auth-card__footer

/* Dashboard */
.dashboard
dashboard__sidebar
dashboard__main
dashboard__content
dashboard__header
dashboard__welcome
dashboard__subtitle
dashboard__grid
stat-card
stat-card__icon
stat-card__value
stat-card__label
stat-card__change
```

---

## 8. Responsive Breakpoints

```css
/* Mobile First Approach */

/* Base styles - Mobile (< 640px) */

/* Small devices (landscape phones) */
@media (min-width: 640px) { }

/* Medium devices (tablets) */
@media (min-width: 768px) { }

/* Large devices (desktops) */
@media (min-width: 1024px) { }

/* Extra large devices (large desktops) */
@media (min-width: 1280px) { }

/* 2X Extra large devices (extra large desktops) */
@media (min-width: 1536px) { }
```

---

## 9. Accessibility Standards

### Color Contrast Requirements
- Normal text: 4.5:1 minimum contrast ratio
- Large text (18px+ or 14px+ bold): 3:1 minimum
- UI components: 3:1 minimum
- Focus indicators: 3:1 minimum

### Focus States
```css
/* Global focus visible style */
*:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}

/* Remove default focus for mouse users */
*:focus:not(:focus-visible) {
  outline: none;
}
```

### Skip Link
```html
<a href="#main-content" class="skip-link">Skip to main content</a>
```

```css
.skip-link {
  position: absolute;
  top: -100%;
  left: 50%;
  transform: translateX(-50%);
  padding: var(--space-3) var(--space-6);
  background: var(--color-primary-600);
  color: var(--color-neutral-0);
  font-weight: var(--font-weight-semibold);
  border-radius: var(--radius-md);
  z-index: 9999;
  transition: top 0.2s ease;
}

.skip-link:focus {
  top: var(--space-4);
}
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 10. Animation & Transitions

### Timing Functions
```css
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### Transition Durations
```css
--duration-fast: 150ms;
--duration-normal: 200ms;
--duration-slow: 300ms;
--duration-slower: 500ms;
```

### Common Transitions
```css
/* Button hover */
transition: all var(--duration-normal) var(--ease-out);

/* Card hover */
transition: transform var(--duration-slow) var(--ease-out),
            box-shadow var(--duration-slow) var(--ease-out);

/* Input focus */
transition: border-color var(--duration-fast) var(--ease-out),
            box-shadow var(--duration-fast) var(--ease-out);

/* Page transitions */
transition: opacity var(--duration-slow) var(--ease-in-out);
```

---

## 11. File Structure

```
saylani-ai-hackathon-feb26/
├── index.html              # Landing page
├── login.html              # Login page
├── signup.html             # Signup page
├── dashboard.html          # Main dashboard template
├── style.css               # Main stylesheet
├── app.js                  # Main JavaScript
├── assets/
│   ├── images/
│   │   ├── logo.svg
│   │   └── illustrations/
│   └── icons/
│       └── sprites.svg
├── components/             # Reusable HTML components
│   ├── sidebar.html
│   ├── topbar.html
│   └── cards/
└── UI-UX-SPECIFICATION.md  # This document
```

---

## 12. Implementation Priority

### Phase 1: Foundation
1. CSS custom properties (colors, typography, spacing)
2. Base reset and global styles
3. Button components
4. Form elements

### Phase 2: Layout Components
1. Landing page hero section
2. Features section
3. Footer
4. Auth page layouts

### Phase 3: Dashboard
1. Sidebar navigation
2. Top bar
3. Dashboard grid layout
4. Stat cards

### Phase 4: Polish
1. Animations and transitions
2. Responsive refinements
3. Accessibility audit
4. Performance optimization

---

## 13. Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 90+ | ✅ Full |
| Firefox | 88+ | ✅ Full |
| Safari | 14+ | ✅ Full |
| Edge | 90+ | ✅ Full |
| Opera | 76+ | ✅ Full |

### Fallbacks Required
- `@supports` for backdrop-filter
- Gradient fallbacks for older browsers
- Flexbox fallbacks where Grid is used

---

*Document Version: 1.0*
*Last Updated: March 1, 2026*
*Design System: AI Clinic Management + Smart Diagnosis*
