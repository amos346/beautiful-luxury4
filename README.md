# Beautiful Luxury — Lagos, Nigeria

Exquisite handcrafted designer luxury bags based in Lagos State, Nigeria. Built as a high-end minimalist e-commerce landing page with direct WhatsApp concierge ordering, AI bag stylist quiz, and responsive design.

## Tech Stack
- **Framework**: React 19 + TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

---

## Project Structure
```text
├── public/
│   └── images/                # High-resolution product & hero images
├── src/
│   ├── assets/                # Asset assets
│   ├── App.tsx                # Main application component & sections
│   ├── index.css              # Global styles & Tailwind imports
│   └── main.tsx               # React application entry point
├── index.html                 # HTML entry point with Google Fonts & SEO tags
├── package.json               # Dependencies & scripts
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite build configuration
├── vercel.json                # Vercel deployment & SPA routing config
└── README.md                  # Project documentation
```

---

## Local Development Instructions

1. **Clone or Extract the Project ZIP**:
   Ensure all files (including `public/` and `src/`) are extracted to your local machine.

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

4. **Build for Production**:
   ```bash
   npm run build
   ```

5. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## GitHub & Vercel Deployment Instructions

1. **Push to GitHub**:
   - Create a new repository on GitHub.
   - Initialize git and push the complete project root:
     ```bash
     git init
     git add .
     git commit -m "Initial commit: Beautiful Luxury web app"
     git branch -M main
     git remote add origin https://github.com/your-username/your-repo.git
     git push -u origin main
     ```

2. **Deploy on Vercel**:
   - Log in to [Vercel](https://vercel.com).
   - Click **Add New...** -> **Project**.
   - Import your GitHub repository.
   - Vercel will automatically detect the **Vite** preset:
     - **Framework Preset**: Vite
     - **Root Directory**: `./`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
     - **Install Command**: `npm install`
   - Click **Deploy**.
