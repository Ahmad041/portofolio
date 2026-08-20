# DESIGN.md - UI Portofolio Ahmad041

## 1. Vision & Aesthetic
A sleek, modern, and high-impact developer portfolio designed for **Muhammad Ferdy Alamsyah (Ahmad041)**, a Full-Stack & AI Software Developer. 
The aesthetic is **Modern Premium Glass**, featuring elegant corporate/startup vibes with deep slate backgrounds, indigo accents, and subtle glassmorphism.

Key visual characteristics:
- **Deep Dark Mode**: Deep slate and navy backgrounds (#0F172A) that look professional and clean.
- **Premium Accents**: Indigo Blue (#4F46E5) and Rose Pink (#E11D48) for gradients, badges, and interactive elements.
- **Glassmorphism**: Translucent cards with subtle backdrop blur, 1px soft borders, and smooth hover elevation.
- **Typography**: Clean, tech-forward sans-serif typography (Inter or Plus Jakarta Sans) paired with monospace accents for code badges.

## 2. Color Palette
- **Background Primary**: `#0B0F19` (Very Deep Slate)
- **Background Secondary / Card**: `#1E293B` (Slate) with 80% opacity and backdrop blur
- **Border Glass**: `rgba(255, 255, 255, 0.08)` (normal) / `rgba(79, 70, 229, 0.5)` (active/hover)
- **Text Primary**: `#F8FAFC` (Crisp White)
- **Text Secondary**: `#94A3B8` (Slate Muted)
- **Accent Primary (Indigo)**: `#4F46E5` (Links, primary CTA, active states)
- **Accent Secondary (Rose Pink)**: `#E11D48` (Highlights, special badges)

## 3. Typography & Spacing
- **Headings**: Bold, geometric, with optional gradient text (`background: linear-gradient(90deg, #4F46E5, #E11D48); -webkit-background-clip: text; color: transparent;`).
- **Body**: High-legibility sans-serif, 1.6 line-height.
- **Spacing Scale**: Generous padding (24px to 48px in cards) to create a breathable, premium feel.
- **Border Radius**: 12px for standard cards, 20px for hero containers, 999px for pills/badges.

## 4. Components & Layouts
- **Hero Section**: Dynamic split or centered layout with floating glowing tech-stack pills, a bold tagline, and dual CTA buttons.
- **Project Cards**: Featured cards with preview mockup area, tech stack pills, GitHub star stats, and glowing hover transitions.
- **Interactive Tech Stack Grid**: Categorized pills/icons for AI & Desktop, Backend & Web, and Systems.

## 6. Design System Notes for Stitch Generation
```
DESIGN SYSTEM (REQUIRED):
- Theme: Modern Premium Glass, Elegant Startup/Corporate Developer Portfolio.
- Colors: Deep slate background (#0F172A), glassmorphic cards (#1E293B with subtle border rgba(255,255,255,0.08)), text in crisp white (#F8FAFC) and slate (#94A3B8).
- Accents: Vibrant gradients using Indigo Blue (#4F46E5) and Rose Pink (#E11D48). Use gradient text for key headings.
- Cards & Containers: Rounded corners (8px for badges, 16px for cards), soft indigo hover effects, glassmorphic backdrop styling.
- Typography: Clean modern sans-serif (Inter/Outfit) with monospace accents for code/stats.
- Overall Vibe: Premium, elegant, highly professional, visually stunning. Avoid basic plain colors or simple layouts!
```
