# CHEMISTRY NOTES SPEC (permanent requirements for every chapter)

## Purpose
Paid IIT-JEE Chemistry notes (JEE Main + Advanced). Must be far better than free notes. A student should learn the whole chapter from zero using only these notes. A 1-2 page chapter is a failure.

## Length
15-20 printed A4 pages per chapter (6,000-8,000 words plus diagrams). Small chapters at least 8-10 pages.

## Language
Very simple English, short sentences, friendly teacher tone. Flow: Idea -> Why it happens -> Rule/Formula/Reaction -> Example. Real-life analogy for every hard concept. Emojis for headings and key points (🧪 💡 ⚠️ ✅ 🎯 🧠), not overdone. Never write "and so on", "similarly", "etc." and never skip steps.

## Required structure (in this order)
1. 🎯 Chapter Overview: JEE weightage, difficulty, prerequisites, roadmap
2. 🧠 Concept Map (SVG flowchart)
3. 📖 Topic-wise Theory, 6-10 subtopics. Each has: simple explanation + analogy, definition box, formula/rule box (every symbol, unit), full derivation (Physical) / full mechanism with arrow-pushing and reasoning (Organic) / reason-based trends and exceptions (Inorganic), labelled SVG diagram with caption, tricks and mnemonics, common mistakes, special cases
4. ✍️ Solved Examples: minimum 4 per subtopic (Easy -> JEE Main -> JEE Advanced), full step-by-step solutions, collapsible
5. 🔥 JEE Special: PYQ patterns, examiner traps, 10 must-remember results
6. 📝 25+ Practice Questions (Single, Multiple, Integer, Numerical, Matching, Assertion-Reason) with answers and hints, collapsible
7. ⚡ One-page Quick Revision Sheet (formulas, reactions, trends, tricks)
8. 🔗 Links to other chapters + advanced extensions
9. Prev / Next chapter navigation

## Chemistry-specific rules
- Physical: every numerical step with units, shortcuts, graphs.
- Organic: for every reaction give reagent, conditions, mechanism, product and WHY. Comparison tables (SN1/SN2, acidity/basicity, stability orders). Reagent Cheat Sheet at chapter end. Bond-line structures in SVG.
- Inorganic: cover ALL NCERT facts line by line, trend tables, exceptions, colours of ions/compounds, preparation reactions, memory tricks.
- Every equation balanced, every structure chemically correct. Verify all formulas, reactions, colours and answers.

## Diagrams and simulations
Labelled inline SVG diagrams. 5-8 working canvas/JS simulations per chapter with sliders and Play/Pause/Reset, plus a mobile-friendly fallback.

## Design and tech
Responsive, same look in all chapters. Color boxes: Definition blue, Formula/Rule green, Tip yellow, Warning red, Example purple, Reaction orange. Sticky sidebar TOC with progress, dark/light mode, collapsible solutions, A4 print CSS with page breaks. KaTeX + mhchem for maths and equations.

## Isolation
Only edit public/iit/chemistry-notes/ and CHEMISTRY_PROGRESS.md. Prefixes: CSS "chem-", JS "chemApp", localStorage "chem_". Never touch other files, never edit page.tsx, never run npm install.
