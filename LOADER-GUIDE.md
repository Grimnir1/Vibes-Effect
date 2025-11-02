# Page Loader Implementation Guide

## ✅ What's Been Implemented

A beautiful camera-themed loader has been added to all pages in your Vibes Effect Media website.

### Features:
- 🎥 **Camera animation** - Matches your photography brand
- ⚡ **Smooth transitions** - Fades in/out elegantly
- 📱 **Responsive design** - Works on all devices
- 🔄 **Route-based loading** - Shows on every page navigation
- 🎨 **Brand colors** - Uses your primary color (#318FF3)

## 📁 Files Created

1. **`src/components/PageLoader.jsx`** - Reusable loader component
2. **`src/css/loader.css`** - Loader styles and animations
3. **Updated `src/App.jsx`** - Integrated loader with routing
4. **Updated `src/index.css`** - Imported loader styles

## 🎨 Loader Styles Available

The CSS file includes **3 different loader styles** you can switch between:

### 1. Camera Loader (Currently Active)
```jsx
<div className="camera-loader">
  <div className="camera-body">
    <div className="camera-lens">
      <div className="lens-inner"></div>
    </div>
    <div className="camera-flash"></div>
  </div>
</div>
```

### 2. Spinner Loader (Simple)
```jsx
<div className="spinner-loader"></div>
```

### 3. Dots Loader (Minimalist)
```jsx
<div className="dots-loader">
  <div className="dot"></div>
  <div className="dot"></div>
  <div className="dot"></div>
</div>
```

## ⚙️ Customization Options

### Change Loader Duration
In `src/App.jsx`, line 26:
```javascript
}, 600);  // Change this value (in milliseconds)
```

### Change Loader Colors
In `src/css/loader.css`:
```css
.page-loader {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  /* Change background gradient */
}

.camera-body {
  background: #318FF3; /* Change camera color */
}
```

### Change Loader Text
In `src/App.jsx`, line 44:
```jsx
<p className="loader-text">Vibes Effect Media</p>
```

### Switch to Different Loader Style
Replace the camera loader div in `src/App.jsx` (lines 36-43) with one of the alternatives:

**For Spinner:**
```jsx
<div className="spinner-loader"></div>
<p className="loader-text">Loading...</p>
```

**For Dots:**
```jsx
<div className="dots-loader">
  <div className="dot"></div>
  <div className="dot"></div>
  <div className="dot"></div>
</div>
<p className="loader-text">Loading...</p>
```

## 🎯 How It Works

1. **Initial Load**: Loader shows when the app first loads
2. **Route Changes**: Loader appears when navigating between pages
3. **Auto-hide**: Automatically disappears after 600ms
4. **Scroll Reset**: Page scrolls to top after loading

## 🔧 Advanced Customization

### Add Loading State to Individual Components
```jsx
import { useState, useEffect } from 'react';

function YourComponent() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data or perform async operation
    setTimeout(() => setLoading(false), 1000);
  }, []);

  if (loading) {
    return <div className="spinner-loader"></div>;
  }

  return <div>Your content</div>;
}
```

### Disable Loader on Specific Pages
In `src/App.jsx`, add condition:
```javascript
const excludedPaths = ['/contact'];
const shouldShowLoader = !excludedPaths.includes(location.pathname);

{loading && shouldShowLoader && (
  <div className="page-loader">
    {/* loader content */}
  </div>
)}
```

### Add Progress Bar
Add to `src/css/loader.css`:
```css
.progress-bar {
  width: 200px;
  height: 4px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
  margin: 20px auto;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #318FF3;
  animation: progress 0.6s ease-in-out;
}

@keyframes progress {
  from { width: 0%; }
  to { width: 100%; }
}
```

Then add to loader:
```jsx
<div className="progress-bar">
  <div className="progress-fill"></div>
</div>
```

## 📱 Responsive Behavior

The loader automatically adjusts for mobile devices:
- Smaller camera size on mobile
- Adjusted text size
- Optimized animations

## 🎨 Animation Details

- **Camera bounce**: 1.5s infinite loop
- **Lens rotation**: 2s continuous spin
- **Flash pulse**: 1.5s fade in/out
- **Text pulse**: 1.5s opacity change
- **Page fade out**: 0.5s smooth transition

## 🐛 Troubleshooting

### Loader not showing?
1. Check that `loader.css` is imported in `index.css`
2. Verify the loader div is in `App.jsx`
3. Clear browser cache and rebuild

### Loader stays too long?
Reduce the timeout value in `App.jsx` line 26

### Loader appears too quickly?
Increase the timeout value or add minimum display time:
```javascript
const minDisplayTime = 500;
const startTime = Date.now();

setTimeout(() => {
  const elapsed = Date.now() - startTime;
  const remaining = Math.max(0, minDisplayTime - elapsed);
  
  setTimeout(() => setLoading(false), remaining);
}, 600);
```

## 🚀 Performance Tips

1. **Optimize timing**: Keep loader duration between 400-800ms
2. **Lazy load images**: Already implemented with react-lazy-load-image-component
3. **Preload critical assets**: Add to index.html
4. **Use CSS animations**: More performant than JavaScript

## 📊 Browser Compatibility

✅ Chrome/Edge (latest)  
✅ Firefox (latest)  
✅ Safari (latest)  
✅ Mobile browsers  

## 🎁 Bonus: Loading Skeleton

For image galleries, consider adding skeleton loaders:
```css
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

---

**Implementation Status**: ✅ Complete  
**Last Updated**: October 8, 2025  
**Tested**: All pages and routes
