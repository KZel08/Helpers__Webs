# Helpers — On-Demand Service & Helper Booking Web App (Source Code)

This document contains the complete React + Tailwind CSS v3 + Lucide Icons source code for the **Helpers** desktop-optimized web application. A developer can copy these files to quickly replicate the entire project structure.

---

## 1. Project Scaffolding & Configuration

### Initialization Commands
```bash
# 1. Initialize Vite React project
npx --yes create-vite@latest helpers-app --template react
cd helpers-app

# 2. Install dependencies (React 19 & Lucide icons)
npm install
npm install lucide-react

# 3. Install Tailwind CSS v3 & its peer deps, then scaffold config files
npm install -D tailwindcss@^3 postcss autoprefixer
npx tailwindcss init -p
```

### [vite.config.js](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/vite.config.js)
```javascript
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Tailwind v3 runs as a plain PostCSS plugin (see postcss.config.js),
// so there's no dedicated Vite plugin to register here.
export default defineConfig({
  plugins: [react()],
})
```

### [tailwind.config.js](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/tailwind.config.js)
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F1115',
        surface: '#161920',
        border: '#222733',
        primary: '#586CFF',
        secondary: '#7E57FF',
        'cyan-blue': '#00F2FE',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      keyframes: {
        slideInRight: {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'slide-in-right': 'slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
      },
    },
  },
  plugins: [],
}
```

### [postcss.config.js](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/postcss.config.js)
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### [index.html](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/index.html)
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Helpers — Sleek On-Demand Home Services & Helper Booking App</title>
    <meta name="description" content="Book verified on-demand helpers for cleaning, AC repair, plumbing, salon services, and electrical fixes. Quick 60-minute response time." />
    <!-- Preconnect to Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  </head>
  <body class="bg-[#0F1115] text-[#e2e8f0]">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## 2. Core Styling System

### [src/index.css](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/src/index.css)
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom scrollbar for horizontal categories scroll and overall aesthetic */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #0F1115;
}
::-webkit-scrollbar-thumb {
  background: #222733;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #586CFF;
}

body {
  background-color: #0F1115;
  color: #e2e8f0;
  font-family: 'Inter', sans-serif;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

/* Custom glow effects */
.glow-primary {
  box-shadow: 0 0 20px rgba(88, 108, 255, 0.25);
}

.glow-secondary {
  box-shadow: 0 0 20px rgba(126, 87, 255, 0.25);
}

/* Slide in from right for drawer (keyframes now also registered in tailwind.config.js
   as the `animate-slide-in-right` utility — kept here too so the class works even
   if a component references the raw animation name). */
@keyframes slideInRight {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

.animate-slide-in-right {
  animation: slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Fade in keyframes */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-out forwards;
}

/* Glassmorphism utility */
.glassmorphism {
  background: rgba(22, 25, 32, 0.85);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(34, 39, 51, 0.6);
}

/* Hide default mobile tap highlight */
* {
  -webkit-tap-highlight-color: transparent;
}
```

### [src/App.css](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/src/App.css)
```css
/* CSS reset styles are configured in index.css */
```

---

## 3. Data & Utilities

### [src/hooks/useCountdown.js](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/src/hooks/useCountdown.js)
```javascript
import { useState, useEffect } from 'react';

export function useCountdown(initialHours = 2) {
  const [timeLeft, setTimeLeft] = useState(initialHours * 3600);

  useEffect(() => {
    const cacheKey = `helpers_timer_${initialHours}`;
    let targetTime = localStorage.getItem(cacheKey);

    if (!targetTime) {
      targetTime = Date.now() + initialHours * 3600 * 1000;
      localStorage.setItem(cacheKey, targetTime.toString());
    } else {
      targetTime = parseInt(targetTime, 10);
      if (targetTime < Date.now()) {
        targetTime = Date.now() + initialHours * 3600 * 1000;
        localStorage.setItem(cacheKey, targetTime.toString());
      }
    }

    const updateTimer = () => {
      const remainingMs = targetTime - Date.now();
      if (remainingMs <= 0) {
        setTimeLeft(0);
        const nextTarget = Date.now() + initialHours * 3600 * 1000;
        localStorage.setItem(cacheKey, nextTarget.toString());
      } else {
        setTimeLeft(Math.floor(remainingMs / 1000));
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [initialHours]);

  const formatTime = () => {
    const hours = Math.floor(timeLeft / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;

    const pad = (num) => String(num).padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  return { timeLeft, formatTime };
}
```

### [src/data/mockData.js](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/src/data/mockData.js)
```javascript
export const categories = [
  { id: 'cleaning', label: 'Cleaning', icon: 'Broom', color: 'text-amber-400 bg-amber-500/10' },
  { id: 'plumbing', label: 'Plumbing', icon: 'Wrench', color: 'text-blue-400 bg-blue-500/10' },
  { id: 'electrical', label: 'Electrical', icon: 'Zap', color: 'text-yellow-400 bg-yellow-500/10' },
  { id: 'salon', label: 'Salon', icon: 'Scissors', color: 'text-rose-400 bg-rose-500/10' },
  { id: 'ac', label: 'AC Repair', icon: 'Snowflake', color: 'text-cyan-400 bg-cyan-500/10' },
  { id: 'pest', label: 'Pest Control', icon: 'Bug', color: 'text-emerald-400 bg-emerald-500/10' },
  { id: 'painting', label: 'Painting', icon: 'Palette', color: 'text-purple-400 bg-purple-500/10' },
  { id: 'more', label: 'More', icon: 'Plus', color: 'text-gray-400 bg-gray-500/10' },
];

export const helpers = [
  {
    id: 'h1',
    name: 'Arjun Mehta',
    avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&h=150&fit=crop&crop=face',
    category: 'cleaning',
    categoryLabel: 'Deep Cleaning Specialist',
    rating: 4.9,
    reviewsCount: 312,
    verified: true,
    experience: 5,
    rate: 599,
    bio: 'Dedicated deep cleaning specialist with 5+ years of experience across luxury apartments and commercial offices in Bandra. Punctual, background-verified, and focuses on 100% customer satisfaction.',
    completedBookings: 1420,
    saved: true
  },
  {
    id: 'h2',
    name: 'Vikram Singh',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&h=150&fit=crop&crop=face',
    category: 'electrical',
    categoryLabel: 'Certified Electrician',
    rating: 4.8,
    reviewsCount: 245,
    verified: true,
    experience: 7,
    rate: 499,
    bio: 'Government-certified electrician specializing in home wiring, appliance installation, and complex fuse-box repairs. Known for swift diagnostic skills and neat work.',
    completedBookings: 980,
    saved: false
  },
  {
    id: 'h3',
    name: 'Rohan Sharma',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    category: 'ac',
    categoryLabel: 'AC & Cooling Expert',
    rating: 4.9,
    reviewsCount: 189,
    verified: true,
    experience: 4,
    rate: 699,
    bio: 'AC servicing expert covering split, window, and central cooling units. Focused on eco-friendly gas recharging, filter cleaning, and energy-efficiency optimization.',
    completedBookings: 670,
    saved: true
  },
  {
    id: 'h4',
    name: 'Priya Das',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    category: 'salon',
    categoryLabel: 'Senior Hair & Beauty Stylist',
    rating: 4.7,
    reviewsCount: 423,
    verified: true,
    experience: 8,
    rate: 799,
    bio: 'Professional salon expert with 8 years at premium Mumbai salons. Brings the absolute luxury spa, hair makeover, and skincare experience straight to your doorstep.',
    completedBookings: 2150,
    saved: false
  },
  {
    id: 'h5',
    name: 'Karan Joshi',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=face',
    category: 'plumbing',
    categoryLabel: 'Sanitary & Pipe Master',
    rating: 4.6,
    reviewsCount: 154,
    verified: true,
    experience: 6,
    rate: 449,
    bio: 'Expert plumber handling leakage control, sanitary fittings, pipe replacements, and drainage clearing. Available for emergency runs and home renovations.',
    completedBookings: 810,
    saved: false
  },
  {
    id: 'h6',
    name: 'Amit Patel',
    avatar: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=150&h=150&fit=crop&crop=face',
    category: 'pest',
    categoryLabel: 'Eco Pest Controller',
    rating: 4.9,
    reviewsCount: 96,
    verified: true,
    experience: 3,
    rate: 899,
    bio: 'Eco-friendly and pet-safe herbal pest control services. Complete eradication of termites, bedbugs, and cockroaches with a 90-day warranty.',
    completedBookings: 320,
    saved: false
  }
];

export const flashDeals = [
  {
    id: 'f1',
    title: 'AC Gas Recharging & Deep Clean',
    category: 'ac',
    discount: '40% OFF',
    originalPrice: 1499,
    discountedPrice: 899,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&h=200&fit=crop',
    timerHours: 1.5,
  },
  {
    id: 'f2',
    title: 'Bathroom Deep Cleaning (Set of 2)',
    category: 'cleaning',
    discount: '30% OFF',
    originalPrice: 1299,
    discountedPrice: 899,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&h=200&fit=crop',
    timerHours: 2.2,
  },
  {
    id: 'f3',
    title: 'Complete Living Room Painting',
    category: 'painting',
    discount: '25% OFF',
    originalPrice: 4999,
    discountedPrice: 3749,
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300&h=200&fit=crop',
    timerHours: 3.0,
  }
];

export const initialBookings = [
  {
    id: 'b_init_1',
    serviceTitle: 'Deep Cleaning Service',
    helperName: 'Arjun Mehta',
    helperAvatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&h=150&fit=crop&crop=face',
    dateTime: 'Tomorrow • 10:00 AM',
    price: 599,
    status: 'Upcoming',
    address: '12, Linking Road, Bandra West, Mumbai',
    sessions: 1,
    tier: 'Standard Visit'
  },
  {
    id: 'b_init_2',
    serviceTitle: 'Emergency Electrical Fix',
    helperName: 'Vikram Singh',
    helperAvatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&h=150&fit=crop&crop=face',
    dateTime: '15 Aug 2026 • 02:00 PM',
    price: 499,
    status: 'Completed',
    address: '12, Linking Road, Bandra West, Mumbai',
    sessions: 1,
    tier: 'Emergency / Same Day'
  }
];

export const liveActivity = [
  { id: 1, user: 'Sanya K.', service: 'AC Repair', rating: '5.0 ★', time: '2 mins ago', location: 'Bandra East' },
  { id: 2, user: 'Rohit P.', service: 'Home Deep Clean', rating: '4.8 ★', time: '5 mins ago', location: 'Khar West' },
  { id: 3, user: 'Anjali S.', service: 'Salon at Home', rating: '5.0 ★', time: '12 mins ago', location: 'Santacruz' },
  { id: 4, user: 'Kabir D.', service: 'Electrical Leak fix', rating: '4.9 ★', time: '18 mins ago', location: 'Bandra West' }
];

export const testimonials = [
  {
    id: 1,
    name: 'Meera Sen',
    role: 'Homeowner, Bandra',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'Helpers has completely changed how I manage my house. Booking Arjun was so easy, and he arrived exactly on time. Highly recommended!'
  },
  {
    id: 2,
    name: 'Rajiv Malhotra',
    role: 'Tech Lead',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'The emergency electrical service was a lifesaver. Had a short circuit on a Sunday morning and Vikram fixed it within an hour. Excellent response!'
  },
  {
    id: 3,
    name: 'Neha Kapoor',
    role: 'Freelancer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'Tried the salon at home last week. Priya was incredibly neat and professional. Much more comfortable than visiting a brick-and-mortar salon.'
  }
];
```

---

## 4. Layout & Modals Logic

### [src/components/Modals.jsx](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/src/components/Modals.jsx)
```javascript
import React, { useState } from 'react';
import { 
  X, Star, Award, ShieldCheck, Clock, Calendar, 
  MapPin, Minus, Plus, Phone, MessageSquare, Ticket, 
  CheckCircle2, AlertCircle, Sparkles, ChevronRight 
} from 'lucide-react';

export function HelperDetailModal({ helper, isOpen, onClose, onProceedToBooking }) {
  if (!isOpen || !helper) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      ></div>

      <div className="relative w-full sm:w-[460px] h-full bg-[#161920] border-l border-[#222733] shadow-2xl flex flex-col z-50 animate-slide-in-right">
        <div className="flex justify-between items-center px-6 py-5 border-b border-[#222733]">
          <div>
            <h3 className="text-lg font-display font-bold text-white">Helper Profile</h3>
            <p className="text-xs text-gray-400 mt-0.5">Professional details and highlights</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 rounded-xl bg-[#0F1115] hover:bg-[#222733] text-gray-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex items-center space-x-4 bg-[#0F1115]/40 border border-[#222733]/50 p-4 rounded-3xl">
            <div className="relative flex-shrink-0">
              <img 
                src={helper.avatar} 
                alt={helper.name} 
                className="w-16 h-16 rounded-full object-cover border-2 border-primary"
              />
              {helper.verified && (
                <div className="absolute -bottom-1 -right-1 bg-primary text-white p-1 rounded-full border-2 border-[#161920]">
                  <ShieldCheck size={12} />
                </div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="text-lg font-display font-extrabold text-white truncate">{helper.name}</h4>
              <p className="text-xs text-gray-400 font-medium">{helper.categoryLabel}</p>
              
              <div className="flex items-center space-x-3 mt-2 text-xs">
                <div className="flex items-center text-amber-400 font-semibold">
                  <Star size={13} className="fill-amber-400 mr-1" />
                  <span>{helper.rating} <span className="text-gray-400 font-normal">({helper.reviewsCount})</span></span>
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                <span className="text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-full">
                  {helper.experience} yrs exp
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 py-4 bg-[#0F1115] border border-[#222733] rounded-2xl text-center">
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Success Rate</p>
              <p className="text-base font-extrabold text-white mt-1">99.2%</p>
            </div>
            <div className="border-x border-[#222733]">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Completed</p>
              <p className="text-base font-extrabold text-white mt-1">{helper.completedBookings}+ jobs</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Hourly Rate</p>
              <p className="text-base font-extrabold text-white mt-1">₹{helper.rate}</p>
            </div>
          </div>

          <div className="space-y-2">
            <h5 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider">Professional Bio</h5>
            <p className="text-xs text-gray-300 leading-relaxed bg-[#0F1115] border border-border p-4 rounded-2xl">
              {helper.bio}
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider">Quality Guarantees</h5>
            <div className="grid grid-cols-2 gap-3 text-xs text-gray-300">
              <div className="flex items-center space-x-2 bg-[#0F1115] p-3 rounded-2xl border border-border">
                <Clock size={16} className="text-primary" />
                <span className="font-semibold">On-Time Arrival</span>
              </div>
              <div className="flex items-center space-x-2 bg-[#0F1115] p-3 rounded-2xl border border-border">
                <Award size={16} className="text-secondary" />
                <span className="font-semibold">Verified Ratings</span>
              </div>
              <div className="flex items-center space-x-2 bg-[#0F1115] p-3 rounded-2xl border border-border col-span-2">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span className="font-semibold">Background-Checked Security</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-[#222733] bg-[#0F1115] flex items-center space-x-4">
          <button className="p-3.5 rounded-2xl bg-[#161920] border border-[#222733] text-gray-400 hover:text-white transition-all active:scale-95">
            <Phone size={18} />
          </button>
          <button className="p-3.5 rounded-2xl bg-[#161920] border border-[#222733] text-gray-400 hover:text-white transition-all active:scale-95">
            <MessageSquare size={18} />
          </button>
          <button 
            onClick={onProceedToBooking}
            className="flex-1 py-3.5 bg-primary hover:bg-primary/95 text-white font-bold rounded-2xl transition-all glow-primary hover:-translate-y-0.5 active:translate-y-0 active:scale-95 text-center text-sm font-display"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export function BookingSelectorModal({ helper, isOpen, onClose, onBack, onProceedToCheckout }) {
  if (!isOpen || !helper) return null;

  const [selectedDate, setSelectedDate] = useState('11 Jul');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [sessions, setSessions] = useState(1);
  const [selectedTier, setSelectedTier] = useState('Standard');

  const dateOptions = [
    { day: '11', month: 'Jul', label: '11 Jul', desc: 'Thu' },
    { day: '12', month: 'Jul', label: '12 Jul', desc: 'Fri' },
    { day: '13', month: 'Jul', label: '13 Jul', desc: 'Sat' },
    { day: '14', month: 'Jul', label: '14 Jul', desc: 'Sun' },
    { day: '15', month: 'Jul', label: '15 Jul', desc: 'Mon' },
    { day: '16', month: 'Jul', label: '16 Jul', desc: 'Tue' },
  ];

  const timeSlots = ['08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'];

  const pricingTiers = [
    { id: 'Standard', name: 'Standard Visit', rate: helper.rate, desc: 'Quick fix, inspection & minor diagnostics' },
    { id: 'Deep', name: 'Deep / Premium', rate: helper.rate + 150, desc: 'Thorough inspection, detailed cleaning/repair' },
    { id: 'Emergency', name: 'Emergency / Same Day', rate: helper.rate + 300, desc: 'Priority express scheduling within 60 mins' },
  ];

  const activeTierObj = pricingTiers.find(t => t.id === selectedTier);
  const currentRate = activeTierObj.rate;
  const subtotal = currentRate * sessions;

  const handleProceed = () => {
    onProceedToCheckout({
      date: selectedDate,
      time: selectedTime,
      sessions,
      tierName: activeTierObj.name,
      basePrice: currentRate,
      subtotal
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative w-full sm:w-[460px] h-full bg-[#161920] border-l border-[#222733] shadow-2xl flex flex-col z-50 animate-slide-in-right">
        <div className="flex justify-between items-center px-6 py-5 border-b border-[#222733]">
          <button onClick={onBack} className="text-xs font-semibold text-gray-400 hover:text-white transition-colors">
            ← Back
          </button>
          <div>
            <h3 className="text-lg font-display font-bold text-white text-center">Schedule Visit</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-[#0F1115] text-gray-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="space-y-3">
            <h4 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider">1. Select Pricing Tier</h4>
            <div className="space-y-2.5">
              {pricingTiers.map((tier) => (
                <button
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    selectedTier === tier.id
                      ? 'bg-primary/10 border-primary text-white'
                      : 'bg-[#0F1115] border-[#222733] hover:border-gray-700 text-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-xs">{tier.name}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5 leading-normal">{tier.desc}</p>
                    </div>
                    <p className="font-extrabold text-base text-white ml-4">₹{tier.rate}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider">2. Select Visit Date</h4>
            <div className="flex space-x-2.5 overflow-x-auto pb-2 scrollbar-thin">
              {dateOptions.map((date) => (
                <button
                  key={date.label}
                  onClick={() => setSelectedDate(date.label)}
                  className={`flex-shrink-0 flex flex-col items-center justify-center w-14 h-16 rounded-xl border transition-all ${
                    selectedDate === date.label
                      ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-102'
                      : 'bg-[#0F1115] border-[#222733] text-gray-400 hover:border-gray-700'
                  }`}
                >
                  <span className="text-[10px] opacity-80 mb-0.5">{date.desc}</span>
                  <span className="text-sm font-extrabold">{date.day}</span>
                  <span className="text-[9px] uppercase opacity-85 mt-0.5">{date.month}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider">3. Select Time Slot</h4>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 px-1 text-center rounded-xl border text-xs font-bold transition-all ${
                    selectedTime === time
                      ? 'bg-primary/20 border-primary text-white scale-102'
                      : 'bg-[#0F1115] border-[#222733] text-gray-400 hover:border-gray-700'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between bg-[#0F1115] border border-[#222733] p-4 rounded-2xl">
            <div>
              <h4 className="text-xs font-display font-bold text-white uppercase tracking-wider">4. Set Booking Slots</h4>
              <p className="text-[10px] text-gray-400 mt-0.5">₹{currentRate} per session/slot</p>
            </div>
            <div className="flex items-center space-x-3.5 bg-[#161920] border border-[#222733] p-1.5 rounded-xl">
              <button 
                onClick={() => setSessions(prev => Math.max(1, prev - 1))}
                className="w-7 h-7 rounded-lg bg-[#0F1115] border border-[#222733] flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <Minus size={12} />
              </button>
              <span className="text-sm font-bold text-white w-4 text-center">{sessions}</span>
              <button 
                onClick={() => setSessions(prev => prev + 1)}
                className="w-7 h-7 rounded-lg bg-[#0F1115] border border-[#222733] flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <Plus size={12} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-[#222733] bg-[#0F1115] flex items-center justify-between">
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Subtotal</p>
            <p className="text-xl font-extrabold text-white">₹{subtotal}</p>
          </div>
          <button 
            onClick={handleProceed}
            className="px-6 py-3.5 bg-primary hover:bg-primary/95 text-white font-bold rounded-2xl transition-all glow-primary active:scale-95 text-center flex items-center space-x-2 text-xs font-display"
          >
            <span>Proceed to Checkout</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function CheckoutModal({ helper, bookingDetails, isOpen, onClose, onBack, onConfirmBooking }) {
  if (!isOpen || !helper || !bookingDetails) return null;

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const address = "12, Linking Road, Bandra West, Mumbai - 400050";
  const platformFee = 49;
  const subtotal = bookingDetails.subtotal;
  
  const discountAmount = appliedPromo 
    ? Math.round((subtotal * appliedPromo.discountPercent) / 100)
    : 0;

  const finalTotal = subtotal + platformFee - discountAmount;

  const handleApplyPromo = () => {
    setPromoError('');
    if (promoCode.trim().toUpperCase() === 'FIRST30') {
      setAppliedPromo({ code: 'FIRST30', discountPercent: 30 });
      setPromoCode('');
    } else if (promoCode.trim() === '') {
      setPromoError('Please input a promo code.');
    } else {
      setPromoError('Invalid code. Try "FIRST30"!');
    }
  };

  const handleConfirm = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      onConfirmBooking({
        serviceTitle: helper.category === 'ac' ? 'AC Service' : `${helper.categoryLabel} Visit`,
        helperName: helper.name,
        helperAvatar: helper.avatar,
        dateTime: `${bookingDetails.date} • ${bookingDetails.time}`,
        price: finalTotal,
        sessions: bookingDetails.sessions,
        tier: bookingDetails.tierName,
        address
      });
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative w-full sm:w-[460px] h-full bg-[#161920] border-l border-[#222733] shadow-2xl flex flex-col z-50 animate-slide-in-right">
        <div className="flex justify-between items-center px-6 py-5 border-b border-[#222733]">
          <button onClick={onBack} className="text-xs font-semibold text-gray-400 hover:text-white transition-colors" disabled={isSubmitting}>
            ← Back
          </button>
          <div>
            <h3 className="text-lg font-display font-bold text-white text-center">Summary Checkout</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-[#0F1115] text-gray-400 hover:text-white" disabled={isSubmitting}>
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="space-y-2">
            <h4 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider">Service Address</h4>
            <div className="bg-[#0F1115] border border-border p-4 rounded-2xl flex items-start space-x-3.5">
              <div className="p-2.5 bg-primary/10 rounded-xl text-primary mt-0.5">
                <MapPin size={15} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-white">Home (Rahul Verma)</p>
                <p className="text-[11px] text-gray-400 mt-1 leading-normal">{address}</p>
              </div>
              <button className="text-xs font-bold text-primary hover:underline self-center px-2 py-1">
                Change
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider">Job Summary</h4>
            <div className="bg-[#0F1115] border border-border p-4 rounded-2xl space-y-4">
              <div className="flex items-center space-x-3">
                <img src={helper.avatar} alt={helper.name} className="w-10 h-10 rounded-full object-cover border border-primary/25" />
                <div>
                  <p className="text-xs font-bold text-white">{helper.name}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{bookingDetails.tierName} • {bookingDetails.sessions} Slot{bookingDetails.sessions > 1 ? 's' : ''}</p>
                </div>
              </div>
              <div className="h-px bg-[#222733]"></div>
              
              <div className="flex items-center justify-between text-xs text-gray-300">
                <div className="flex items-center space-x-2">
                  <Calendar size={13} className="text-primary" />
                  <span>{bookingDetails.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock size={13} className="text-secondary" />
                  <span>{bookingDetails.time}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider">Coupon Promo Code</h4>
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <Ticket size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Promo code (try FIRST30)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full pl-10 pr-4 py-3.5 bg-[#0F1115] border border-border rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <button
                onClick={handleApplyPromo}
                className="px-5 bg-secondary hover:bg-secondary/90 text-white font-bold rounded-xl text-xs transition-colors"
              >
                Apply
              </button>
            </div>

            {promoError && (
              <p className="text-xs text-rose-500 flex items-center mt-1">
                <AlertCircle size={12} className="mr-1" />
                {promoError}
              </p>
            )}

            {appliedPromo && (
              <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl mt-2 text-emerald-400 text-xs font-semibold">
                <div className="flex items-center">
                  <CheckCircle2 size={14} className="mr-1.5 fill-emerald-500 text-[#161920]" />
                  <span>Discount code <b>{appliedPromo.code}</b> active!</span>
                </div>
                <button 
                  onClick={() => setAppliedPromo(null)} 
                  className="text-gray-400 hover:text-rose-500 font-bold"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider">Billing details</h4>
            <div className="bg-[#0F1115] border border-border p-4 rounded-2xl space-y-3.5 text-xs text-gray-300">
              <div className="flex justify-between">
                <span>Service Fee ({bookingDetails.sessions} Slot{bookingDetails.sessions > 1 ? 's' : ''})</span>
                <span className="text-white font-bold">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Platform Fee</span>
                <span className="text-white font-bold">₹{platformFee}</span>
              </div>
              
              {appliedPromo && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Coupon Discount (30% OFF)</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}

              <div className="h-px bg-[#222733] my-1"></div>
              <div className="flex justify-between font-bold text-white text-sm">
                <span>Payable Amount</span>
                <span className="text-primary text-base">₹{finalTotal}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-[#222733] bg-[#0F1115]">
          <button 
            onClick={handleConfirm}
            disabled={isSubmitting}
            className={`w-full py-4 bg-primary hover:bg-primary/95 text-white font-bold rounded-2xl transition-all glow-primary flex items-center justify-center space-x-2 text-center text-xs font-display ${
              isSubmitting ? 'opacity-80 cursor-not-allowed' : 'active:scale-95'
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <svg className="animate-spin h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Confirming Booking...</span>
              </div>
            ) : (
              <>
                <CheckCircle2 size={16} />
                <span>Confirm Booking & Pay ₹{finalTotal}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
```

---

## 5. Main Framework Screens

### [src/components/HomeView.jsx](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/src/components/HomeView.jsx)
```javascript
import React, { useState, useEffect } from 'react';
import { 
  MapPin, Bell, Search, SlidersHorizontal, Sparkles, 
  ChevronRight, Wrench, Zap, Scissors, Snowflake, Bug, 
  Palette, Plus, Clock, Star, ShieldCheck, Share2, 
  UserCheck, ShieldAlert, Award, Gift, Calendar
} from 'lucide-react';
import { categories, helpers, flashDeals, liveActivity, testimonials } from '../data/mockData';
import { useCountdown } from '../hooks/useCountdown';

function FlashDealTimer({ timerHours }) {
  const { formatTime } = useCountdown(timerHours);
  return (
    <div className="flex items-center space-x-1.5 text-rose-500 font-mono text-xs font-bold bg-rose-500/10 py-1.5 px-3 rounded-full border border-rose-500/20">
      <Clock size={12} className="mr-0.5 animate-pulse" />
      <span>{formatTime()} left</span>
    </div>
  );
}

export function HomeView({ 
  onSelectCategory, 
  onSelectHelper, 
  activeBooking, 
  onNavigateToTab, 
  onViewBookingDetails 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [promoIndex, setPromoIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPromoIndex((prev) => (prev === 0 ? 1 : 0));
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Broom': return <Sparkles size={22} />;
      case 'Wrench': return <Wrench size={22} />;
      case 'Zap': return <Zap size={22} />;
      case 'Scissors': return <Scissors size={22} />;
      case 'Snowflake': return <Snowflake size={22} />;
      case 'Bug': return <Bug size={22} />;
      case 'Palette': return <Palette size={22} />;
      default: return <Plus size={22} />;
    }
  };

  return (
    <div className="space-y-8 pb-16 animate-fade-in">
      <div className="bg-[#161920]/40 border border-[#222733]/50 rounded-[32px] p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight leading-tight m-0">
              Good morning, Rahul 👋
            </h1>
            <p className="text-sm text-gray-400 mt-1.5 font-sans">
              Book highly experienced and background-verified helpers in under 60 seconds.
            </p>
          </div>
          
          <div className="flex space-x-3 w-full md:w-[450px]">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                placeholder="Search AC repair, salon, plumber..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onNavigateToTab('explore', { query: searchQuery });
                  }
                }}
                className="w-full pl-12 pr-4 py-3.5 bg-[#0F1115] border border-border rounded-2xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors font-sans"
              />
            </div>
            <button 
              onClick={() => onNavigateToTab('explore', { query: searchQuery })}
              className="p-3.5 bg-primary hover:bg-primary/95 text-white rounded-2xl transition-all glow-primary hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-3 overflow-x-auto pb-1 scrollbar-thin">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex-shrink-0">Popular:</span>
          {categories.slice(0, 7).map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="flex-shrink-0 px-4 py-2 bg-[#0F1115] hover:bg-surface border border-border rounded-full text-xs font-semibold text-gray-300 hover:text-white transition-all active:scale-95 flex items-center space-x-1.5"
            >
              <span className={cat.color.split(' ')[0]}>{getCategoryIcon(cat.icon)}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 to-rose-600 p-6 md:p-8 shadow-xl text-white flex flex-col justify-between min-h-[220px]">
          {promoIndex === 0 ? (
            <div className="space-y-3.5 animate-fade-in max-w-lg">
              <span className="text-[10px] font-extrabold bg-white/20 px-3 py-1 rounded-full uppercase tracking-widest">
                Members Privilege
              </span>
              <h3 className="text-2xl font-display font-extrabold leading-tight">
                Free priority booking with Helpers Plus
              </h3>
              <p className="text-xs text-white/90 font-medium">
                Skip queues entirely and secure top-rated experts with no platform fee. Try Helpers Plus today.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5 animate-fade-in max-w-lg">
              <span className="text-[10px] font-extrabold bg-white/20 px-3 py-1 rounded-full uppercase tracking-widest">
                Limited Coupon
              </span>
              <h3 className="text-2xl font-display font-extrabold leading-tight">
                Get ₹200 off your first 3 services
              </h3>
              <p className="text-xs text-white/90 font-medium">
                Use the coupon code <span className="font-mono bg-white/25 px-2 py-0.5 rounded text-white font-extrabold text-sm">FIRST30</span> at checkout.
              </p>
            </div>
          )}

          <div className="flex items-center justify-between mt-4">
            <button className="px-6 py-2.5 bg-white text-gray-900 text-xs font-bold rounded-xl shadow-lg hover:bg-gray-100 active:scale-95 transition-all">
              Upgrade Free
            </button>
            <div className="flex space-x-2">
              <span className={`w-1.5 h-1.5 rounded-full transition-all ${promoIndex === 0 ? 'bg-white w-4' : 'bg-white/40'}`}></span>
              <span className={`w-1.5 h-1.5 rounded-full transition-all ${promoIndex === 1 ? 'bg-white w-4' : 'bg-white/40'}`}></span>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-border p-6 rounded-3xl flex flex-col justify-between min-h-[220px]">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] font-bold text-secondary bg-secondary/10 border border-secondary/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Coins Program
                </span>
                <h4 className="text-lg font-bold text-white mt-2">Helpers Reward Coins</h4>
              </div>
              <Gift size={24} className="text-secondary" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-end text-xs">
                <span className="text-white font-extrabold text-base">1,240 pts</span>
                <span className="text-gray-400">Target: 2,000 pts</span>
              </div>
              <div className="w-full bg-[#0F1115] h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-secondary h-full w-[62%]" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-gray-400 border-t border-[#222733] pt-4">
            <span>Redeem for ₹150 cash back</span>
            <button className="px-4 py-1.5 bg-secondary/15 hover:bg-secondary/25 border border-secondary/20 text-secondary text-xs font-bold rounded-lg transition-all active:scale-95">
              Redeem
            </button>
          </div>
        </div>
      </div>

      {activeBooking && (
        <div className="p-5 bg-primary/10 border border-primary/20 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-48 h-48 bg-primary/5 rounded-full blur-2xl"></div>
          <div className="flex items-center space-x-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary flex-shrink-0">
              <Sparkles size={20} className="animate-pulse" />
            </div>
            <div>
              <span className="text-[9px] bg-primary text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Upcoming Appointment
              </span>
              <h4 className="text-base font-bold text-white mt-1">{activeBooking.serviceTitle}</h4>
              <p className="text-xs text-gray-400 mt-0.5">With {activeBooking.helperName} • {activeBooking.tier}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6 relative z-10 border-t md:border-t-0 border-[#222733] pt-3 md:pt-0">
            <div className="flex items-center space-x-2 text-xs text-gray-300">
              <Calendar size={14} className="text-primary" />
              <span>{activeBooking.dateTime}</span>
            </div>
            <button 
              onClick={onViewBookingDetails}
              className="px-4 py-2 bg-primary/25 hover:bg-primary/35 border border-primary/25 text-white text-xs font-bold rounded-xl transition-all active:scale-95 flex items-center"
            >
              <span>Track details</span>
              <ChevronRight size={14} className="ml-1" />
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-xl font-display font-extrabold text-white tracking-tight">Browse Categories</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="p-4 bg-surface hover:bg-[#1f232e] border border-border rounded-2xl flex flex-col items-center justify-center transition-all hover:-translate-y-1 hover:border-gray-700 active:translate-y-0 group"
            >
              <div className={`p-3 rounded-xl ${cat.color} mb-3 group-hover:scale-105 transition-transform`}>
                {getCategoryIcon(cat.icon)}
              </div>
              <span className="text-xs font-bold text-gray-300 font-sans text-center truncate w-full">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-display font-extrabold text-white tracking-tight">⚡ Hourly Flash Deals</h3>
          <span className="text-xs text-primary font-bold bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">Limited items left</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {flashDeals.map((deal) => (
            <div
              key={deal.id}
              onClick={() => onSelectCategory(deal.category)}
              className="bg-surface border border-border rounded-3xl overflow-hidden hover:border-gray-700 cursor-pointer transition-all hover:-translate-y-1 group"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={deal.image} alt={deal.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161920] to-transparent"></div>
                <div className="absolute top-4 left-4 bg-cyanBlue text-gray-950 text-xs font-extrabold px-3 py-1 rounded-full shadow-lg">
                  {deal.discount}
                </div>
                <div className="absolute bottom-4 right-4">
                  <FlashDealTimer timerHours={deal.timerHours} />
                </div>
              </div>

              <div className="p-5 space-y-3 bg-surface">
                <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors line-clamp-1">{deal.title}</h4>
                <div className="flex items-baseline space-x-2">
                  <span className="text-lg font-extrabold text-white">₹{deal.discountedPrice}</span>
                  <span className="text-xs text-gray-500 line-through">₹{deal.originalPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-display font-extrabold text-white tracking-tight">🌟 Top Helpers Nearby</h3>
          <button 
            onClick={() => onNavigateToTab('explore')}
            className="text-xs font-bold text-primary hover:underline flex items-center"
          >
            <span>See all nearby helpers</span>
            <ChevronRight size={14} className="ml-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {helpers.slice(0, 3).map((helper) => (
            <div
              key={helper.id}
              onClick={() => onSelectHelper(helper)}
              className="p-5 bg-surface hover:bg-[#1a1d26] border border-border rounded-3xl flex flex-col justify-between space-y-4 cursor-pointer transition-all hover:border-gray-700 active:scale-[0.99] group"
            >
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img src={helper.avatar} alt={helper.name} className="w-14 h-14 rounded-full object-cover border border-[#222733]" />
                  {helper.verified && (
                    <span className="absolute -bottom-0.5 -right-0.5 bg-primary text-white p-0.5 rounded-full border border-surface shadow-md">
                      <ShieldCheck size={11} />
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors truncate">{helper.name}</h4>
                    <span className="text-xs font-bold text-white bg-[#0F1115] border border-border py-0.5 px-2 rounded-full">
                      ₹{helper.rate}/hr
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{helper.categoryLabel}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-xs text-gray-400 bg-[#0F1115]/50 border border-border/60 p-2.5 rounded-xl justify-between">
                <div className="flex items-center text-amber-400 font-semibold">
                  <Star size={12} className="fill-amber-400 mr-1" />
                  <span>{helper.rating} <span className="text-gray-400 font-normal">({helper.reviewsCount} reviews)</span></span>
                </div>
                <span>•</span>
                <span>{helper.experience} years experience</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-xl font-display font-extrabold text-white tracking-tight">🟢 Live Booking Activity</h3>
          <div className="bg-surface border border-border rounded-3xl divide-y divide-[#222733] overflow-hidden">
            {liveActivity.map((activity) => (
              <div key={activity.id} className="p-4 flex items-center justify-between text-xs hover:bg-[#1a1d26] transition-colors">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-gray-300 font-medium">
                    <b>{activity.user}</b> in {activity.location} booked <b>{activity.service}</b>
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-gray-500 font-sans">
                  <span className="text-amber-400 font-semibold">{activity.rating}</span>
                  <span>•</span>
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-display font-extrabold text-white tracking-tight">🛡️ Why Choose Helpers?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 bg-surface border border-border rounded-2xl text-center space-y-2">
              <div className="p-2.5 bg-primary/10 rounded-xl text-primary inline-block">
                <UserCheck size={20} />
              </div>
              <p className="text-xs font-bold text-white">Verified Pros</p>
              <p className="text-[10px] text-gray-400 leading-normal">Every provider is fully background verified</p>
            </div>
            <div className="p-5 bg-surface border border-border rounded-2xl text-center space-y-2">
              <div className="p-2.5 bg-secondary/10 rounded-xl text-secondary inline-block">
                <Clock size={20} />
              </div>
              <p className="text-xs font-bold text-white">60-Min Arrival</p>
              <p className="text-[10px] text-gray-400 leading-normal">On-demand slots matching within 60 mins</p>
            </div>
            <div className="p-5 bg-surface border border-border rounded-2xl text-center space-y-2">
              <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-400 inline-block">
                <Award size={20} />
              </div>
              <p className="text-xs font-bold text-white">100% Satisfaction</p>
              <p className="text-[10px] text-gray-400 leading-normal">Free rework if you're not fully satisfied</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-display font-extrabold text-white tracking-tight">💬 What Customers Say</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="bg-surface border border-border p-5 rounded-3xl flex flex-col justify-between space-y-4 hover:border-gray-700 transition-all"
            >
              <p className="text-xs text-gray-300 italic leading-relaxed">
                "{test.text}"
              </p>
              
              <div className="flex items-center justify-between border-t border-[#222733]/50 pt-4">
                <div className="flex items-center space-x-2.5">
                  <img src={test.avatar} alt={test.name} className="w-9 h-9 rounded-full object-cover" />
                  <div>
                    <h5 className="text-xs font-bold text-white">{test.name}</h5>
                    <p className="text-[10px] text-gray-500">{test.role}</p>
                  </div>
                </div>
                <div className="flex text-amber-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} size={10} className="fill-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-gradient-to-r from-emerald-950/40 to-teal-900/40 border border-emerald-500/10 rounded-[32px] flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="space-y-1.5 text-center md:text-left">
          <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/15 py-0.5 px-2.5 rounded-full border border-emerald-500/10">
            REFERRAL REWARDS
          </span>
          <h4 className="text-base font-bold text-white">Refer friends, earn ₹200 wallet credits</h4>
          <p className="text-xs text-gray-400 max-w-md">
            Get credited automatically when they confirm their first helper visit. They get ₹200 free credit instantly!
          </p>
        </div>
        <button className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-gray-950 text-xs font-bold rounded-xl transition-all active:scale-95 flex items-center space-x-2 shadow-lg shadow-emerald-500/10 font-display">
          <Share2 size={13} />
          <span>Invite Friends Now</span>
        </button>
      </div>
    </div>
  );
}
```

### [src/components/ExploreView.jsx](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/src/components/ExploreView.jsx)
```javascript
import React, { useState, useEffect } from 'react';
import { Search, Star, ShieldCheck, ArrowUpDown, Filter, X } from 'lucide-react';
import { helpers, categories } from '../data/mockData';

export function ExploreView({ 
  selectedCategory, 
  onSelectCategory, 
  onSelectHelper,
  initialSearchQuery = ''
}) {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [activeSort, setActiveSort] = useState('rating');
  const [maxPrice, setMaxPrice] = useState(1000);

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  const filteredHelpers = helpers.filter((helper) => {
    const matchesCategory = selectedCategory === 'all' || helper.category === selectedCategory;
    const matchesSearch = helper.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          helper.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          helper.bio.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = helper.rate <= maxPrice;
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const sortedHelpers = [...filteredHelpers].sort((a, b) => {
    if (activeSort === 'rating') return b.rating - a.rating;
    if (activeSort === 'experience') return b.experience - a.experience;
    if (activeSort === 'rate-low') return a.rate - b.rate;
    if (activeSort === 'rate-high') return b.rate - a.rate;
    return 0;
  });

  return (
    <div className="space-y-6 pb-16 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#222733]/50 pb-5">
        <div>
          <h2 className="text-3xl font-display font-extrabold text-white leading-tight">Explore Helpers</h2>
          <p className="text-sm text-gray-400 mt-1">Book background-verified home service professionals near you</p>
        </div>
        
        <div className="relative w-full md:w-[400px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search by name, tags, or bio details..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-surface border border-border rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors font-sans"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <aside className="lg:sticky lg:top-24 space-y-6 bg-surface/30 border border-border p-5 rounded-3xl">
          <div className="flex justify-between items-center pb-2 border-b border-[#222733]/50">
            <span className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center">
              <Filter size={14} className="mr-1.5 text-primary" /> Filters
            </span>
            {(selectedCategory !== 'all' || searchQuery !== '' || maxPrice !== 1000) && (
              <button 
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); setMaxPrice(1000); }}
                className="text-[10px] text-gray-500 hover:text-white font-semibold transition-colors"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Services</h4>
            <div className="flex flex-wrap lg:flex-col gap-2">
              <button
                onClick={() => onSelectCategory('all')}
                className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-primary/10 border-primary text-white font-bold'
                    : 'bg-surface/50 border-border text-gray-400 hover:text-white hover:border-gray-700'
                }`}
              >
                All Services
              </button>
              {categories.slice(0, 7).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-primary/10 border-primary text-white font-bold'
                      : 'bg-surface/50 border-border text-gray-400 hover:text-white hover:border-gray-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3.5">
            <div className="flex justify-between text-xs font-semibold text-gray-400">
              <span className="uppercase tracking-wider">Max Budget</span>
              <span className="text-white font-bold">₹{maxPrice} / visit</span>
            </div>
            <input 
              type="range" 
              min="400" 
              max="1000" 
              step="50"
              value={maxPrice} 
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full accent-primary h-1 bg-[#0F1115] rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-gray-500 font-bold">
              <span>₹400</span>
              <span>₹700</span>
              <span>₹1000</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Sort Results</h4>
            <div className="relative">
              <select
                value={activeSort}
                onChange={(e) => setActiveSort(e.target.value)}
                className="w-full bg-[#0F1115] border border-border text-gray-300 font-semibold py-3 px-3.5 rounded-xl text-xs focus:outline-none focus:border-primary cursor-pointer appearance-none"
              >
                <option value="rating">Top Rated Professionals</option>
                <option value="experience">Most Experienced</option>
                <option value="rate-low">Pricing: Low to High</option>
                <option value="rate-high">Pricing: High to Low</option>
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-xs">▼</div>
            </div>
          </div>
        </aside>

        <section className="lg:col-span-3 space-y-4">
          <div className="flex justify-between items-center text-xs text-gray-400 font-medium">
            <span>Showing {sortedHelpers.length} background-verified helper{sortedHelpers.length !== 1 ? 's' : ''}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {sortedHelpers.length > 0 ? (
              sortedHelpers.map((helper) => (
                <div
                  key={helper.id}
                  onClick={() => onSelectHelper(helper)}
                  className="bg-surface border border-border hover:border-gray-700 p-5 rounded-3xl flex flex-col justify-between space-y-4 cursor-pointer transition-all hover:-translate-y-0.5 active:scale-[0.99] group shadow-lg"
                >
                  <div className="flex items-start space-x-4">
                    <div className="relative flex-shrink-0">
                      <img 
                        src={helper.avatar} 
                        alt={helper.name} 
                        className="w-14 h-14 rounded-full object-cover border border-[#222733]"
                      />
                      {helper.verified && (
                        <span className="absolute -bottom-1 -right-1 bg-primary text-white p-0.5 rounded-full border border-surface shadow-md">
                          <ShieldCheck size={11} />
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-base font-extrabold text-white group-hover:text-primary transition-colors truncate">
                            {helper.name}
                          </h3>
                          <p className="text-xs text-gray-400 font-medium mt-0.5">{helper.categoryLabel}</p>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-base font-extrabold text-white">₹{helper.rate}</p>
                          <p className="text-[10px] text-gray-500">per visit</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 mt-3">
                        <div className="flex items-center text-xs font-semibold text-amber-400 bg-amber-400/5 px-2.5 py-0.5 rounded-lg border border-amber-400/10">
                          <Star size={12} className="fill-amber-400 mr-1" />
                          <span>{helper.rating} <span className="text-gray-400 font-normal">({helper.reviewsCount})</span></span>
                        </div>
                        <span className="text-xs text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-full">
                          {helper.experience} yrs exp
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed bg-[#0F1115] border border-border p-3.5 rounded-2xl line-clamp-2">
                    {helper.bio}
                  </p>

                  <div className="flex justify-between items-center pt-2 border-t border-[#222733]/50 text-xs">
                    <span className="text-gray-500 font-medium font-sans">Available slots today</span>
                    <span className="text-primary font-bold flex items-center space-x-0.5 group-hover:translate-x-0.5 transition-all">
                      <span>View Profile & Book</span>
                      <span>→</span>
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full p-12 text-center bg-surface border border-border rounded-3xl space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#0F1115] flex items-center justify-center text-gray-500 mx-auto">
                  <Search size={22} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">No service partners match your search</h4>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1 leading-normal">
                    Try raising your budget limit, search using general keywords, or select a different category.
                  </p>
                </div>
                <button 
                  onClick={() => { setSelectedCategory('all'); setSearchQuery(''); setMaxPrice(1000); }}
                  className="px-4 py-2 bg-primary hover:bg-primary/90 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
```

### [src/components/BookingsView.jsx](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/src/components/BookingsView.jsx)
```javascript
import React, { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

export function BookingsView({ bookings, onCancelBooking, onViewDetails }) {
  const [activeSegment, setActiveSegment] = useState('upcoming');
  const [cancellingId, setCancellingId] = useState(null);

  const upcomingBookings = bookings.filter(b => b.status === 'Upcoming');
  const pastBookings = bookings.filter(b => b.status === 'Completed' || b.status === 'Cancelled');

  const handleCancelClick = (bookingId) => {
    setCancellingId(bookingId);
  };

  const confirmCancel = () => {
    if (cancellingId) {
      onCancelBooking(cancellingId);
      setCancellingId(null);
    }
  };

  return (
    <div className="space-y-6 pb-16 animate-fade-in max-w-4xl mx-auto">
      <div>
        <h2 className="text-3xl font-display font-extrabold text-white leading-tight">My Bookings</h2>
        <p className="text-sm text-gray-400 mt-1">Track and manage your service history</p>
      </div>

      <div className="p-1 bg-surface border border-border rounded-2xl flex max-w-md">
        <button
          onClick={() => setActiveSegment('upcoming')}
          className={`flex-1 py-3 text-center text-sm font-semibold rounded-xl transition-all ${
            activeSegment === 'upcoming'
              ? 'bg-primary text-white shadow-lg glow-primary font-bold'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Upcoming ({upcomingBookings.length})
        </button>
        <button
          onClick={() => setActiveSegment('past')}
          className={`flex-1 py-3 text-center text-sm font-semibold rounded-xl transition-all ${
            activeSegment === 'past'
              ? 'bg-primary text-white shadow-lg glow-primary font-bold'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Past History ({pastBookings.length})
        </button>
      </div>

      <div className="space-y-4">
        {activeSegment === 'upcoming' ? (
          upcomingBookings.length > 0 ? (
            upcomingBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-surface border border-border rounded-3xl p-6 space-y-4 hover:border-gray-800 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <img
                      src={booking.helperAvatar}
                      alt={booking.helperName}
                      className="w-14 h-14 rounded-full object-cover border border-[#222733]"
                    />
                    <div>
                      <span className="text-[10px] bg-primary/10 text-primary font-bold px-2.5 py-0.5 rounded-full border border-primary/15 uppercase tracking-wider">
                        {booking.tier}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1.5">{booking.serviceTitle}</h3>
                      <p className="text-xs text-gray-400">Assigned helper: {booking.helperName}</p>
                    </div>
                  </div>
                  
                  <div className="text-left sm:text-right">
                    <p className="text-lg font-extrabold text-white">₹{booking.price}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">{booking.sessions} slot{booking.sessions > 1 ? 's' : ''} booked</p>
                  </div>
                </div>

                <div className="h-px bg-[#222733]"></div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300">
                  <div className="flex items-center space-x-2 bg-[#0F1115] border border-border p-3 rounded-xl">
                    <Calendar size={14} className="text-primary" />
                    <span>{booking.dateTime}</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-[#0F1115] border border-border p-3 rounded-xl">
                    <MapPin size={14} className="text-secondary truncate" />
                    <span className="truncate">{booking.address}</span>
                  </div>
                </div>

                {cancellingId === booking.id ? (
                  <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
                    <div className="flex items-start space-x-2.5">
                      <AlertTriangle size={16} className="text-rose-500 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-gray-200">
                        Cancel booking? Process is irreversible and cancellation fees might apply.
                      </p>
                    </div>
                    <div className="flex items-center space-x-2.5 justify-end">
                      <button
                        onClick={() => setCancellingId(null)}
                        className="px-3.5 py-2 bg-[#161920] border border-border text-xs text-gray-400 hover:text-white rounded-lg transition-colors font-semibold"
                      >
                        No, Keep
                      </button>
                      <button
                        onClick={confirmCancel}
                        className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-xs text-white rounded-lg transition-colors font-semibold shadow-md"
                      >
                        Yes, Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3 pt-1">
                    <button
                      onClick={() => handleCancelClick(booking.id)}
                      className="flex-1 py-2.5 bg-transparent hover:bg-rose-500/5 text-rose-500 border border-rose-500/20 hover:border-rose-500/35 text-xs font-semibold rounded-xl transition-all active:scale-98"
                    >
                      Cancel Booking
                    </button>
                    <button
                      onClick={() => onViewDetails(booking)}
                      className="flex-1 py-2.5 bg-[#0F1115] hover:bg-[#1f232e] border border-border text-gray-300 hover:text-white text-xs font-semibold rounded-xl transition-all active:scale-98"
                    >
                      View Receipt Details
                    </button>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="p-12 text-center bg-surface border border-border rounded-3xl space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#0F1115] flex items-center justify-center text-gray-500 mx-auto">
                <Calendar size={22} />
              </div>
              <p className="text-sm font-semibold text-white">No upcoming visits scheduled</p>
              <p className="text-xs text-gray-400 max-w-xs mx-auto">
                Head over to the home catalog to book a background-checked helper.
              </p>
            </div>
          )
        ) : (
          pastBookings.length > 0 ? (
            pastBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-surface border border-border rounded-3xl p-5 space-y-4 opacity-75"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={booking.helperAvatar}
                    alt={booking.helperName}
                    className="w-10 h-10 rounded-full object-cover grayscale border border-[#222733]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        booking.status === 'Completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white mt-1.5">{booking.serviceTitle}</h3>
                    <p className="text-xs text-gray-400">With {booking.helperName}</p>
                  </div>
                  <div className="text-right font-sans">
                    <p className="text-sm font-bold text-white">₹{booking.price}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">{booking.dateTime.split(' • ')[0]}</p>
                  </div>
                </div>

                <div className="h-px bg-[#222733]/50"></div>

                <div className="flex items-center space-x-3 text-xs pt-1">
                  {booking.status === 'Completed' ? (
                    <>
                      <button className="flex-1 py-2.5 bg-[#0F1115] hover:bg-[#1d212b] border border-border text-gray-300 hover:text-white rounded-xl transition-all">
                        ⭐ Rate Visit Experience
                      </button>
                      <button className="flex-1 py-2.5 bg-primary/15 hover:bg-primary/20 text-primary border border-primary/20 rounded-xl transition-all font-semibold">
                        Rebook Service
                      </button>
                    </>
                  ) : (
                    <button className="w-full py-2.5 bg-[#0F1115] hover:bg-[#1d212b] border border-border text-gray-400 hover:text-white rounded-xl transition-all">
                      Review Cancellation Invoices
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center bg-surface border border-border rounded-3xl space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#0F1115] flex items-center justify-center text-gray-500 mx-auto">
                <Calendar size={22} />
              </div>
              <p className="text-sm font-semibold text-white">No historical bookings logged</p>
              <p className="text-xs text-gray-400">Your completed jobs will appear here.</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}
```

### [src/components/ProfileView.jsx](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/src/components/ProfileView.jsx)
```javascript
import React, { useState } from 'react';
import { 
  MapPin, CreditCard, Bell, ShieldCheck, HelpCircle, 
  Star, LogOut, Copy, Check, Crown, ChevronRight 
} from 'lucide-react';

export function ProfileView({ bookingsCount }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('RAHUL200');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const menuItems = [
    { icon: <MapPin size={18} className="text-primary" />, label: 'Saved Addresses', detail: 'Home, Office, Gym' },
    { icon: <CreditCard size={18} className="text-secondary" />, label: 'Payment Methods', detail: 'UPI, HDFC Credit Card' },
    { icon: <Bell size={18} className="text-amber-500" />, label: 'Notifications', detail: 'Sound, Popups, Offers' },
    { icon: <ShieldCheck size={18} className="text-emerald-500" />, label: 'Privacy & Security', detail: 'Passcode, Data permissions' },
    { icon: <HelpCircle size={18} className="text-cyan-500" />, label: 'Help & Support', detail: '24/7 Chat, FAQs' },
    { icon: <Star size={18} className="text-rose-500" />, label: 'Rate the App', detail: 'Support us on App Store' },
  ];

  return (
    <div className="space-y-6 pb-16 animate-fade-in max-w-4xl mx-auto">
      <div className="flex flex-col items-center text-center space-y-4 pt-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center border-4 border-surface shadow-xl text-3xl font-display font-extrabold text-white">
            R
          </div>
          <div className="absolute -bottom-1.5 -right-1.5 bg-[#FFB800] text-gray-950 p-2 rounded-full border-4 border-background shadow-lg">
            <Crown size={14} className="fill-gray-950" />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-display font-extrabold text-white">Rahul Verma</h2>
          <p className="text-xs text-gray-400 mt-1">rahul.verma@gmail.com</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
        <div className="p-4 bg-surface border border-border rounded-2xl text-center space-y-1">
          <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Bookings</p>
          <p className="text-lg font-bold text-white">{bookingsCount || 14}</p>
        </div>
        <div className="p-4 bg-surface border border-border rounded-2xl text-center space-y-1">
          <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Saved</p>
          <p className="text-lg font-bold text-white">6</p>
        </div>
        <div className="p-4 bg-surface border border-border rounded-2xl text-center space-y-1">
          <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Reviews</p>
          <p className="text-lg font-bold text-white">9</p>
        </div>
      </div>

      <div className="p-5 bg-gradient-to-r from-primary/10 to-secondary/15 border border-primary/20 rounded-3xl flex items-center justify-between max-w-2xl mx-auto relative overflow-hidden">
        <div className="space-y-1 relative z-10 mr-4">
          <div className="flex items-center space-x-1.5 text-secondary">
            <Crown size={14} className="fill-secondary" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Helpers Plus Premium</span>
          </div>
          <h4 className="text-base font-bold text-white">Unlock Free Priority Booking</h4>
          <p className="text-xs text-gray-400 leading-normal">
            Get instant match, zero platform fees, and direct prioritised customer care lines.
          </p>
        </div>
        <button className="relative z-10 px-5 py-2.5 bg-secondary text-white text-xs font-bold rounded-xl hover:bg-secondary/95 transition-all shadow-lg active:scale-95 flex-shrink-0">
          Try Free
        </button>
      </div>

      <div className="p-5 bg-surface border border-border rounded-2xl max-w-2xl mx-auto space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Your Referral Code</h4>
            <p className="text-xs text-gray-500 mt-0.5">Share code with friends and get free credits</p>
          </div>
          
          <button 
            onClick={handleCopyCode}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 active:scale-95 ${
              copied 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                : 'bg-[#0F1115] text-gray-300 hover:text-white border border-border'
            }`}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </button>
        </div>

        <div className="p-4 bg-[#0F1115] border border-border rounded-xl text-center select-all">
          <span className="font-mono text-lg font-extrabold text-white tracking-widest uppercase">RAHUL200</span>
        </div>
      </div>

      <div className="space-y-3 max-w-2xl mx-auto">
        <h3 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider pl-1">
          Account Settings
        </h3>
        
        <div className="bg-surface border border-border rounded-3xl divide-y divide-border overflow-hidden">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center justify-between p-4 hover:bg-[#1c202b] transition-all text-left group"
            >
              <div className="flex items-center space-x-3.5">
                <div className="p-2 bg-[#0F1115] rounded-xl border border-border">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{item.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.detail}</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
            </button>
          ))}
          
          <button
            className="w-full flex items-center justify-between p-4 hover:bg-rose-500/5 transition-all text-left group"
          >
            <div className="flex items-center space-x-3.5">
              <div className="p-2 bg-[#0F1115] rounded-xl border border-border">
                <LogOut size={18} className="text-rose-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-rose-500">Sign Out</p>
                <p className="text-xs text-gray-500 mt-0.5">Logout from your account safely</p>
              </div>
            </div>
            <ChevronRight size={16} className="text-rose-500/40 group-hover:text-rose-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
```

---

## 6. Main Orchestrator

### [src/App.jsx](file:///C:/Users/HP/.gemini/antigravity/scratch/helpers-app/src/App.jsx)
```javascript
import React, { useState, useEffect } from 'react';
import { 
  Home, Search, Calendar, User, Bell, Sparkles, 
  MapPin, CheckCircle2, ShieldCheck, HelpCircle, Menu, X
} from 'lucide-react';
import { initialBookings } from './data/mockData';
import { HomeView } from './components/HomeView';
import { ExploreView } from './components/ExploreView';
import { BookingsView } from './components/BookingsView';
import { ProfileView } from './components/ProfileView';
import { 
  HelperDetailModal, 
  BookingSelectorModal, 
  CheckoutModal 
} from './components/Modals';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [bookingsList, setBookingsList] = useState(() => {
    const saved = localStorage.getItem('helpers_bookings');
    return saved ? JSON.parse(saved) : initialBookings;
  });

  const [exploreCategory, setExploreCategory] = useState('all');
  const [exploreSearchQuery, setExploreSearchQuery] = useState('');

  const [selectedHelper, setSelectedHelper] = useState(null);
  const [bookingFlowStep, setBookingFlowStep] = useState('none');
  const [activeBookingDetails, setActiveBookingDetails] = useState(null);

  const [successToast, setSuccessToast] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('helpers_bookings', JSON.stringify(bookingsList));
  }, [bookingsList]);

  const activeBookingWidget = bookingsList.find(b => b.status === 'Upcoming');

  const handleSelectCategory = (catId) => {
    setExploreCategory(catId);
    setExploreSearchQuery('');
    setActiveTab('explore');
  };

  const handleSelectHelper = (helper) => {
    setSelectedHelper(helper);
    setBookingFlowStep('detail');
  };

  const handleProceedToBooking = () => {
    setBookingFlowStep('selector');
  };

  const handleProceedToCheckout = (details) => {
    setActiveBookingDetails(details);
    setBookingFlowStep('checkout');
  };

  const handleConfirmBooking = (newBooking) => {
    const bookingId = `b_${Date.now()}`;
    const booking = {
      id: bookingId,
      ...newBooking,
      status: 'Upcoming'
    };
    setBookingsList(prev => [booking, ...prev]);
    
    setBookingFlowStep('none');
    setSelectedHelper(null);
    setActiveBookingDetails(null);

    setSuccessToast(`Success! Service booked for ${newBooking.dateTime}`);
    setTimeout(() => setSuccessToast(null), 4500);
    setActiveTab('bookings');
  };

  const handleCancelBooking = (bookingId) => {
    setBookingsList(prev => 
      prev.map(b => b.id === bookingId ? { ...b, status: 'Cancelled' } : b)
    );
    setSuccessToast("Booking cancelled successfully.");
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const handleNavigationWithQuery = (tab, params = {}) => {
    if (params.query !== undefined) {
      setExploreSearchQuery(params.query);
      setExploreCategory('all');
    }
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary selection:text-white">
      <header className="sticky top-0 z-40 w-full glassmorphism border-b border-border/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={() => handleNavigationWithQuery('home')} className="flex items-center space-x-2 text-left group">
            <div className="p-2 bg-primary/10 rounded-xl text-primary group-hover:scale-105 transition-transform duration-200">
              <Sparkles size={22} className="fill-primary/20" />
            </div>
            <div>
              <span className="font-display font-extrabold text-white text-xl tracking-tight">Helpers</span>
              <span className="text-[10px] block font-bold text-gray-500 tracking-wider">ON-DEMAND PROS</span>
            </div>
          </button>

          <nav className="hidden md:flex items-center space-x-1.5">
            {[
              { id: 'home', label: 'Home', icon: <Home size={16} /> },
              { id: 'explore', label: 'Explore Services', icon: <Search size={16} /> },
              { id: 'bookings', label: 'My Bookings', icon: <Calendar size={16} />, badge: activeBookingWidget },
              { id: 'profile', label: 'Profile', icon: <User size={16} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleNavigationWithQuery(tab.id)}
                className={`relative px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 border border-transparent ${
                  activeTab === tab.id
                    ? 'bg-primary/10 text-primary border-primary/10 font-bold scale-102'
                    : 'text-gray-400 hover:text-white hover:bg-surface/50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="w-1.5 h-1.5 rounded-full bg-primary ring-2 ring-background"></span>
                )}
              </button>
            ))}
          </nav>

          <div className="hidden sm:flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-surface/50 border border-border px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-300">
              <MapPin size={13} className="text-primary" />
              <span>Bandra West, Mumbai</span>
            </div>

            <button className="relative p-2 rounded-xl bg-surface/50 border border-border text-gray-400 hover:text-white hover:border-gray-700 transition-all active:scale-95">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-primary"></span>
            </button>

            <button 
              onClick={() => handleNavigationWithQuery('profile')}
              className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-display font-extrabold text-sm text-white border-2 border-border shadow-lg hover:border-primary transition-all active:scale-95"
            >
              R
            </button>
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-surface border border-border text-gray-400 hover:text-white"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="md:hidden glassmorphism border-b border-border/80 p-4 space-y-2 animate-fade-in z-30 relative">
          {[
            { id: 'home', label: 'Home', icon: <Home size={18} /> },
            { id: 'explore', label: 'Explore Services', icon: <Search size={18} /> },
            { id: 'bookings', label: 'My Bookings', icon: <Calendar size={18} /> },
            { id: 'profile', label: 'Profile', icon: <User size={18} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleNavigationWithQuery(tab.id)}
              className={`w-full flex items-center space-x-3 p-3 rounded-xl text-left text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-gray-400 hover:text-white hover:bg-surface/50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
          
          <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs text-gray-400 px-3">
            <span className="flex items-center"><MapPin size={12} className="text-primary mr-1" /> Bandra West, Mumbai</span>
            <span className="font-bold">Rahul Verma</span>
          </div>
        </div>
      )}

      {successToast && (
        <div className="fixed top-24 right-6 z-50 w-full max-w-sm bg-[#161920] border-2 border-emerald-500/30 text-white p-4 rounded-2xl flex items-center space-x-3.5 shadow-2xl animate-fade-in shadow-emerald-950/20">
          <CheckCircle2 size={22} className="text-emerald-400 flex-shrink-0" />
          <div>
            <p className="text-xs font-bold text-white uppercase tracking-wider">Notification</p>
            <p className="text-xs text-gray-300 mt-0.5 leading-snug">{successToast}</p>
          </div>
        </div>
      )}

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'home' && (
          <HomeView 
            onSelectCategory={handleSelectCategory}
            onSelectHelper={handleSelectHelper}
            activeBooking={activeBookingWidget}
            onNavigateToTab={handleNavigationWithQuery}
            onViewBookingDetails={() => setActiveTab('bookings')}
          />
        )}

        {activeTab === 'explore' && (
          <ExploreView 
            selectedCategory={exploreCategory}
            onSelectCategory={setExploreCategory}
            onSelectHelper={handleSelectHelper}
            initialSearchQuery={exploreSearchQuery}
          />
        )}

        {activeTab === 'bookings' && (
          <BookingsView 
            bookings={bookingsList}
            onCancelBooking={handleCancelBooking}
            onViewDetails={(booking) => {
              setSuccessToast(`Job details: ${booking.serviceTitle} with ${booking.helperName} at ${booking.address}`);
              setTimeout(() => setSuccessToast(null), 5000);
            }}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView 
            bookingsCount={bookingsList.filter(b => b.status === 'Completed').length + bookingsList.filter(b => b.status === 'Upcoming').length} 
          />
        )}
      </main>

      <footer className="w-full bg-[#0F1115] border-t border-border/80 py-8 px-6 mt-12 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Sparkles size={16} className="text-primary" />
            <span className="font-display font-bold text-gray-300">Helpers On-Demand Service & Helper Booking</span>
          </div>
          <p>© 2026 Helpers Inc. All rights verified. Designed for modern web browsers.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Help Center</a>
          </div>
        </div>
      </footer>

      <HelperDetailModal 
        helper={selectedHelper} 
        isOpen={bookingFlowStep === 'detail'} 
        onClose={() => { setBookingFlowStep('none'); setSelectedHelper(null); }}
        onProceedToBooking={handleProceedToBooking}
      />

      <BookingSelectorModal 
        helper={selectedHelper}
        isOpen={bookingFlowStep === 'selector'}
        onClose={() => { setBookingFlowStep('none'); setSelectedHelper(null); }}
        onBack={() => setBookingFlowStep('detail')}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal 
        helper={selectedHelper}
        bookingDetails={activeBookingDetails}
        isOpen={bookingFlowStep === 'checkout'}
        onClose={() => { setBookingFlowStep('none'); setSelectedHelper(null); setActiveBookingDetails(null); }}
        onBack={() => setBookingFlowStep('selector')}
        onConfirmBooking={handleConfirmBooking}
      />
    </div>
  );
}

export default App;
```
