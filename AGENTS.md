# AGENTS.md

## Project Goal
Build a pixel-perfect, fully responsive home page based on the provided design reference:

`/src/assets/images/home.png`

Follow the reference as closely as possible while maintaining clean, simple, and functional code.

## 1. Design Requirements
- Carefully inspect `home.png` before writing code.
- Match the original design as closely as possible:
  - Layout and section positioning
  - Spacing, margins, and padding
  - Colors, backgrounds, and borders
  - Typography, font sizes, and weights
  - Image sizes, aspect ratios, and alignment
  - Buttons, cards, and other UI elements
- Do not invent a different design.
- Add creative improvements only when they complement the original design.

## 2. Assets
- All images and logos are stored in `/src/assets/images/`.
- Reuse the provided assets wherever appropriate.
- Identify the correct image/logo for each section.
- Do not use random external images or replace existing assets with placeholders.
- Maintain proper image proportions and avoid unnecessary cropping.

## 3. Component Structure
- Use React functional components.
- Create separate, reusable components inside `/src/components/`.
- Keep components simple and focused on individual sections.
- Import and render all page components through `/src/App.jsx`.
- Keep the project structure organized.
- Avoid unnecessary component nesting or overengineering.

## 4. Styling
- Use Tailwind CSS for all styling.
- Follow the existing project configuration and conventions.
- Avoid writing unnecessary custom CSS.
- Use consistent spacing, colors, typography, and responsive utilities.
- Do not introduce additional UI libraries unless absolutely necessary.

## 5. Responsiveness
Ensure the page works properly on:
- Desktop
- Laptop
- Tablet
- Mobile

Requirements:
- No horizontal overflow.
- Images must resize correctly.
- Navigation and layouts must adapt to smaller screens.
- Cards and columns should stack appropriately.
- Maintain good spacing and readability at every breakpoint.

## 6. Animations & Interactions
- Add smooth, subtle animations where appropriate.
- Implement hover effects for buttons, links, and interactive cards.
- Use transitions for interactive elements.
- Add mobile navigation functionality if required.
- Keep animations lightweight and avoid excessive motion.
- Ensure all buttons and interactive elements work correctly.

## 7. Coding Rules
- Write simple, readable, maintainable code.
- Use clear and meaningful component names.
- Avoid duplicate code.
- Do not overengineer.
- Do not add unnecessary dependencies.
- Do not modify unrelated project files.
- Preserve existing functionality and configuration.
- Do not replace the existing project setup.

## 8. Development Workflow
Follow these steps:

1. Inspect the existing project structure and dependencies.
2. Open and carefully analyze `/src/assets/images/home.png`.
3. Inspect `/src/assets/images/` and identify all relevant assets.
4. Plan the home page sections based on the reference.
5. Create separate components inside `/src/components/`.
6. Import and arrange those components in `/src/App.jsx`.
7. Implement the complete page using Tailwind CSS.
8. Make the page fully responsive.
9. Add appropriate animations and interactions.
10. Run the project and check for errors.
11. Compare the browser output with `home.png`.
12. Fix visual differences in spacing, typography, colors, sizing, and alignment.
13. Verify the desktop, tablet, and mobile layouts.

## 9. Final Quality Checklist
Before finishing, verify:

- [ ] Design closely matches `home.png`.
- [ ] All relevant provided assets are used correctly.
- [ ] Components are organized inside `/src/components/`.
- [ ] Components are imported through `/src/App.jsx`.
- [ ] Tailwind CSS is used consistently.
- [ ] Desktop, tablet, and mobile layouts work.
- [ ] No horizontal scrolling or broken layouts.
- [ ] Animations and interactions work.
- [ ] No console errors or broken imports.
- [ ] No unnecessary dependencies or overengineering.

## Important Instructions
- Prioritize design accuracy over unnecessary creativity.
- Do not start coding before inspecting the reference image and assets.
- Do not stop after creating a basic layout.
- Always run the application, inspect the actual browser output, and refine the design.
- Make reasonable decisions independently instead of asking unnecessary questions.
- Keep the implementation simple and professional.

**Final Goal:** Deliver a polished, pixel-accurate, responsive React home page that closely follows `/src/assets/images/home.png` using the existing project assets and Tailwind CSS.