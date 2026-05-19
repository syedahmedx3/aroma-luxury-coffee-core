# Aroma & Co. ☕
**Cinematic Luxury Coffee Café — Full-Stack Frontend**

A premium, bilingual (English / Arabic RTL) single-page React application for an artisan coffee roastery. Built to "Cinematic Luxury" editorial standards with full KSA market support.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Bilingual EN/AR** | Full RTL layout flip, Arabic fonts (Amiri + IBM Plex Sans Arabic) |
| **Glassmorphic Navbar** | Shrinks & frosts on scroll |
| **Hero Section** | Cinematic dark split layout, floating ambient badges, gold gradient headline |
| **Top Picks Carousel** | Horizontal snap-scroll of best-sellers |
| **Smart Menu Grid** | Sticky category tabs, IntersectionObserver scroll-highlighting, glassmorphic card hovers |
| **Receipt Drawer** | Slide-out bill with KSA VAT (15%) breakdown |
| **Slide to Confirm** | Drag gesture (mouse + touch) to place order |
| **Order History** | Digital receipt cards with perforated borders & Repeat Order |
| **Search Overlay** | Full-screen live-filter search, Escape to dismiss |
| **Floating Bottom Nav** | Thumb-reach pill nav for mobile |
| **Bento Story Grid** | Asymmetric editorial grid for the sourcing → roasting → brewing journey |
| **Newsletter** | Email capture with validation in footer |
| **Accessibility** | Semantic HTML5, ARIA labels, keyboard navigation, focus management |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ ([nodejs.org](https://nodejs.org))
- **npm** 9+ (comes with Node)

### Install & Run
```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
aroma-co/
├── public/
│   └── favicon.svg
├── src/
│   ├── lib/
│   │   ├── palette.js          # Design tokens (colour constants)
│   │   ├── data.js             # Menu items, locations, order history
│   │   └── content.js          # Bilingual translations (EN + AR)
│   ├── styles/
│   │   └── globals.css         # CSS reset & base styles
│   ├── components/
│   │   ├── GlobalStyles.jsx    # CSS-in-JS keyframes + utility classes
│   │   ├── TopNav.jsx          # Sticky glassmorphic navigation
│   │   ├── Hero.jsx            # Cinematic hero section
│   │   ├── TopPicksCarousel.jsx # Horizontal best-seller carousel
│   │   ├── SmartMenuGrid.jsx   # Tabbed menu with sticky category headers
│   │   ├── MenuCard.jsx        # Individual menu item card
│   │   ├── StorySection.jsx    # Asymmetric Bento grid story
│   │   ├── OrderHistory.jsx    # Digital receipt cards
│   │   ├── ReceiptDrawer.jsx   # Slide-out cart & bill
│   │   ├── SlideToConfirm.jsx  # Drag-to-confirm gesture widget
│   │   ├── SearchOverlay.jsx   # Full-screen live search
│   │   ├── BottomNav.jsx       # Mobile floating bottom navigation
│   │   └── Footer.jsx          # 4-column footer with newsletter
│   ├── App.jsx                 # Root component & state management
│   └── main.jsx                # React entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🎨 Design System

### Colour Palette
| Token | Hex | Usage |
|---|---|---|
| Espresso | `#120C08` | Primary backgrounds, text, buttons |
| Latte | `#C4A882` | Accents, highlights, badge borders |
| Gold | `#B8956A` | Roasting accent, price emphasis |
| Cream | `#FDFBF7` | Light backgrounds, text on dark |
| Sage | `#8A9A86` | Secondary accent, status, tags |

### Typography
- **LTR (English):** Cormorant Garamond (Serif) + Plus Jakarta Sans (Sans)
- **RTL (Arabic):** Amiri (Serif) + IBM Plex Sans Arabic (Sans)
- Loaded via Google Fonts at runtime

---

## 🌍 Internationalisation (i18n)

Toggle the **EN / AR** pill in the navigation to switch languages. The entire layout direction (`dir="rtl"`) flips automatically, including:
- Text alignment & reading direction
- Cart drawer slide direction (left in RTL, right in LTR)
- Slide-to-confirm drag direction
- All menu item names, descriptions & tasting notes
- Navigation, buttons, section headings, footer

---

## 💳 KSA Market Details
- All prices displayed in **SAR (Saudi Riyals)**
- **VAT at 15%** calculated and displayed in the receipt drawer
- Arabic localisation covers all UI strings

---

## 🔧 Extending the Project

### Adding a new menu item
Edit `src/lib/data.js` → append to the `MENU` array:
```js
{
  id: 14,
  cat: "signature",               // espresso | coldBrew | pastries | signature
  name: { en: "New Drink", ar: "مشروب جديد" },
  desc: { en: "Description", ar: "الوصف" },
  price: 38,                       // SAR
  cal: 120,
  tags: ["vegan"],                 // vegan | gf | veg
  notes: { en: "Tasting notes", ar: "ملاحظات التذوق" },
  top: false,                      // true = appears in Top Picks carousel
  emoji: "🧋",
}
```

### Adding a new translation string
Edit `src/lib/content.js` → add to both `en` and `ar` objects.

---

## 📦 Dependencies
| Package | Version | Purpose |
|---|---|---|
| react | ^18.3.1 | UI framework |
| react-dom | ^18.3.1 | DOM renderer |
| lucide-react | ^0.383.0 | Icon library |
| vite | ^5.4.0 | Build tool & dev server |
| @vitejs/plugin-react | ^4.3.1 | Vite React plugin |

---

## 🗺️ Roadmap
- [ ] Real photography via Unsplash integration
- [ ] Dark mode toggle
- [ ] Booking widget with calendar picker
- [ ] Locations section with map embed
- [ ] Stripe checkout integration
- [ ] Supabase backend for real orders
- [ ] Next.js 15 migration for SSR/SSG

---

*Built with ☕ and a lot of attention to detail.*
