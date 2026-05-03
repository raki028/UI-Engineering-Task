# Carbon Crunch NFT Marketplace

**UI Engineering Task Submission** - Exact recreation of Figma design with responsive implementation.

## 🎯 Task Overview
- Recreated NFT marketplace landing page from Figma design
- Ensured pixel-accurate layout and strong responsiveness
- Added 3 additional pages: About, Pricing, Contact
- Removed Store, Games, and Connect Wallet as specified

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd ui-engineering-task
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```
   - Opens at `http://localhost:5173`

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview production build:
   ```bash
   npm run preview
   ```
   - Opens at `http://localhost:4173`

## 📱 Pages & Features

### Landing Page (`/`)
- Hero section with NFT discovery
- Featured artwork showcase
- NFT collections grid
- Popular artists section
- Community call-to-action

### Additional Pages
- **About** (`/about`): Company mission and services
- **Pricing** (`/pricing`): Subscription plans (Starter, Creator, Pro)
- **Contact** (`/contact`): Contact information and email

### Navigation
- Responsive header with brand and navigation
- Active link highlighting
- Footer with links and social media

## 🛠️ Technologies Used

- **React 18** - Component-based UI
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

## 📐 Responsiveness

- **Desktop**: Full-width layout with multi-column grids
- **Tablet**: Adjusted spacing and typography scaling
- **Mobile**: Stacked sections with optimized touch targets

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx       # Flexible button component
│   ├── HeroSection.jsx  # Standardized hero sections
│   └── PricingCard.jsx  # Pricing plan cards
├── pages/               # Page components
│   ├── Home.jsx         # Landing page
│   ├── About.jsx        # About page
│   ├── Pricing.jsx      # Pricing page
│   ├── Contact.jsx      # Contact page
│   └── NotFound.jsx     # 404 page
├── assets/              # Images and static files
├── App.jsx              # Main app component
├── main.jsx             # App entry point
└── index.css            # Global styles
```

## 🎨 Design System

- **Colors**: NFT marketplace theme with gradients
- **Typography**: Hierarchical text sizing
- **Spacing**: Consistent padding and margins
- **Components**: Reusable for maintainability

## 📦 Build & Deployment

- Production build optimized with Vite
- Static files ready for hosting on Netlify, Vercel, or GitHub Pages
- No backend dependencies - pure frontend

## 📋 Submission Details

- **Live Preview**: Deploy `dist/` folder to Netlify/Vercel
- **Responsive Screenshots**: Desktop (1920px), Tablet (768px), Mobile (375px)
- **GitHub Repository**: Public repo with clear commit history

---

**Built for UI Engineering Assessment - Carbon Crunch**
