# Landpagy - React Landing Page Template

![Landpagy Preview](public/images/home_demos/project.png)

**Landpagy** is a modern, responsive, and feature-rich React landing page template designed for SaaS products, startups, mobile apps, and digital businesses. Built with React 19, Bootstrap 5, and modern web technologies.

---

## 🚀 Features

- **11 Home Page Variations** - Project Management, Software Company, Payment Processing, Billing, Cloud SaaS, Mobile App, HRM, POS, Prototype, and Help Center
- **40+ Pre-built Pages** - Including About, Contact, Blog, Career, Jobs, Services, and more
- **18 UI Element Pages** - Accordions, Team sections, Pricing tables, Testimonials, FAQs, and more
- **29 Reusable Components** - Modular and easy to customize
- **6 Header Variations** - Different header styles for various page types
- **11 Footer Variations** - Multiple footer designs to match your brand
- **4 Coming Soon Pages** - Different countdown page styles
- **Fully Responsive** - Optimized for all devices and screen sizes
- **Modern Animations** - GSAP, WOW.js, and parallax effects
- **Clean Code** - Well-organized, commented, and easy to customize
- **SEO Friendly** - Semantic HTML and optimized structure

---

## 📦 Tech Stack

| Technology | Version |
|------------|---------|
| React | 19.0.0 |
| React Router DOM | 7.1.1 |
| Bootstrap | 5.3.3 |
| SCSS/SASS | 1.83.0 |
| GSAP | 3.12.5 |
| Swiper | 11.1.15 |
| React Slick | 0.30.2 |
| React Scroll Parallax | 3.4.5 |
| GLightbox | 3.3.0 |
| WOW.js | 1.1.3 |

---

## 🛠️ Installation

### Prerequisites

- Node.js (version 18.x or higher recommended)
- npm or yarn

### Steps

1. **Extract the package** to your desired location

2. **Navigate to the project directory**
   ```bash
   cd landpagy-react
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

4. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   yarn start
   ```

5. **Open your browser** and visit `http://localhost:3000`

---

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be generated in the `build` folder, ready for deployment.

---

## 📁 Folder Structure

```
landpagy-react/
├── public/
│   ├── images/              # All images and icons
│   │   ├── home_demos/      # Demo preview images
│   │   ├── banner/          # Hero banner images
│   │   ├── features/        # Feature section images
│   │   ├── testimonial/     # Testimonial images
│   │   └── ...              # Other image folders
│   ├── index.html           # HTML template
│   ├── manifest.json        # PWA manifest
│   └── robots.txt           # SEO robots file
├── src/
│   ├── assets/
│   │   ├── css/             # Compiled CSS files
│   │   ├── fonts/           # Custom fonts
│   │   └── scss/            # SCSS source files
│   ├── components/          # Reusable React components
│   │   ├── About/           # About section components
│   │   ├── Blog/            # Blog components
│   │   ├── Clients/         # Client/brand sections
│   │   ├── Contacts/        # Contact form components
│   │   ├── Counter/         # Counter/statistics
│   │   ├── Cta/             # Call-to-action sections
│   │   ├── Faqs/            # FAQ components
│   │   ├── Features/        # Feature sections
│   │   ├── FeatureWithImg/  # Feature with image
│   │   ├── HelpCenter/      # Help center components
│   │   ├── HeroBanner/      # Hero banner sections
│   │   ├── Integrations/    # Integration sections
│   │   ├── Jobs/            # Job listing components
│   │   ├── Layout/          # Headers & Footers
│   │   │   ├── Header/      # 6 Header variations
│   │   │   └── Footer/      # 11 Footer variations
│   │   ├── NewsLetter/      # Newsletter sections
│   │   ├── Portfolios/      # Portfolio components
│   │   ├── PricePack/       # Pricing table components
│   │   ├── ProcessComponents/ # Process/workflow sections
│   │   ├── Product/         # Product sections
│   │   ├── Select/          # Custom select components
│   │   ├── Service/         # Service sections
│   │   ├── TabSection/      # Tab components
│   │   ├── Testimonial/     # Testimonial sections
│   │   ├── Timer/           # Countdown timer
│   │   ├── Videos/          # Video components
│   │   ├── WhyChoose/       # Why choose us sections
│   │   └── Workflow/        # Workflow components
│   ├── pages/               # Page components
│   │   ├── coming-soon/     # 4 Coming soon pages
│   │   └── elements/        # 18 Element showcase pages
│   ├── utils/               # Utility functions and data
│   ├── App.js               # Main App component
│   ├── routes.js            # Route definitions
│   └── index.js             # Entry point
├── build/                   # Production build output
├── package.json             # Dependencies and scripts
├── CHANGELOG.md             # Version history
└── README.md                # This file
```

---

## 🎨 Customization

### Changing Colors

Edit the SCSS variables in `src/assets/scss/` to customize the color scheme:

```scss
// Primary brand colors
$brand: #ec595a;
$brand-2: #9558ec;

// Text colors
$text-color: #5d5d66;
$black: #171717;
$white: #ffffff;
```

### Adding New Pages

1. Create your page component in `src/pages/`
2. Import and add the route in `src/routes.js`:

```javascript
import NewPage from "./pages/NewPage";

const routes = [
  // ... existing routes
  { path: "/new-page", element: <NewPage /> },
];
```

### Modifying Components

All reusable components are located in `src/components/`. Each component is self-contained and can be easily customized.

---

## 📄 Pages Included

### 🏠 Home Pages (11 Variations)

| Page | Route | Description |
|------|-------|-------------|
| Project Management | `/` | Default home page |
| Software Company | `/home-sc` | Software company landing |
| Software Demo | `/home-sc-two` | Software demo landing |
| Payment Processing | `/home-payment` | Payment gateway landing |
| Account Billing | `/home-billing` | Billing software landing |
| Cloud SaaS | `/home-cloud` | Cloud service landing |
| Mobile App | `/home-app` | Mobile application landing |
| HRM Software | `/home-hrm` | HR management landing |
| POS Software | `/home-pos` | Point of sale landing |
| Prototype | `/home-prototype` | Prototype/design landing |
| Help Center | `/home-help-center` | Help center/support landing |

### 📑 Inner Pages

| Page | Route |
|------|-------|
| About One | `/about-one` |
| About Two | `/about-two` |
| Contact One | `/contact-one` |
| Contact Two | `/contact-two` |
| Product | `/product` |
| Services | `/services` |
| Career | `/career` |
| Jobs | `/jobs` |
| Job Details | `/job-details` |
| Blog | `/blog` |
| Blog Details | `/blog-details` |
| Blog Grid | `/blog-grid` |
| Sign In | `/sign-in` |
| Sign Up | `/sign-up` |
| 404 Not Found | `/*` |

### ⏳ Coming Soon Pages (4 Variations)

| Page | Route |
|------|-------|
| Coming Soon One | `/coming-soon-one` |
| Coming Soon Two | `/coming-soon-two` |
| Coming Soon Three | `/coming-soon-three` |
| Coming Soon Four | `/coming-soon-four` |

### 🧩 Element Pages (18 Components)

| Element | Route |
|---------|-------|
| Accordions | `/accordions` |
| Team | `/team` |
| Integrations | `/integrations` |
| Clients | `/clients` |
| Testimonials | `/testimonials` |
| Videos | `/videos` |
| Contact Forms | `/contact-forms` |
| Process | `/process` |
| Pricing Table One | `/pricing-one` |
| Pricing Table Two | `/pricing-two` |
| Subscribe | `/subscribe` |
| Tabs | `/tabs` |
| Timeline Stories | `/timeline` |
| Get App | `/get-app` |
| Google Maps | `/google-maps` |
| Fun Facts | `/fun-facts` |
| FAQs | `/faqs` |
| Features | `/features` |

---

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode at `http://localhost:3000` |
| `npm run build` | Builds the app for production to the `build` folder |
| `npm test` | Launches the test runner in interactive watch mode |
| `npm run eject` | Ejects from Create React App (one-way operation) |

---

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Latest |
| Firefox | ✅ Latest |
| Safari | ✅ Latest |
| Edge | ✅ Latest |
| Opera | ✅ Latest |

---

## 📝 Changelog

See [CHANGELOG.md](CHANGELOG.md) for detailed version history.

### Version 1.0.0 (January 2026)
- Initial release
- 11 Home page variations
- 40+ pre-built pages
- 29 reusable components
- Full responsive design
- Cross-browser compatible

---

## 📜 Credits & Resources

- [React](https://reactjs.org/) - JavaScript library for building user interfaces
- [React Router](https://reactrouter.com/) - Declarative routing for React
- [Bootstrap](https://getbootstrap.com/) - CSS framework
- [GSAP](https://greensock.com/gsap/) - Professional-grade animation
- [Swiper](https://swiperjs.com/) - Modern touch slider
- [Slick Carousel](https://kenwheeler.github.io/slick/) - Carousel component
- [GLightbox](https://biati-digital.github.io/glightbox/) - Lightbox library
- [WOW.js](https://wowjs.uk/) - Scroll reveal animations
- [React Scroll Parallax](https://react-scroll-parallax.damnthat.tv/) - Parallax effects
- [Font Awesome](https://fontawesome.com/) - Icon library
- [Google Fonts](https://fonts.google.com/) - Web fonts
- Images from [Unsplash](https://unsplash.com/) & [Freepik](https://freepik.com/)

---

## 📧 Support

If you have any questions or need assistance, please contact us:

- **Email:** support@yourcompany.com
- **Documentation:** [View Documentation](#)

---

## 📄 License

This template is licensed for use according to the [ThemeForest Standard License](https://themeforest.net/licenses/standard).

---

**Thank you for purchasing Landpagy!** 🎉

We hope you enjoy using this template as much as we enjoyed creating it. If you like it, please don't forget to rate it ⭐⭐⭐⭐⭐

---

© 2026 Landpagy. All Rights Reserved.
