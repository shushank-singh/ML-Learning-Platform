# IIT-JEE Chemistry Notes — Integration Guide

All Chemistry notes are self-contained inside `public/iit/chemistry-notes/` with zero edits to existing Next.js files.

## 1. Direct Index Route
- Index page: `/iit/chemistry-notes/index.html`
- Chapter files: `/iit/chemistry-notes/chapters/<slug>.html`

## 2. Integrating into `src/app/iit/chapters/[chapterId]/page.tsx`
In `src/app/iit/chapters/[chapterId]/page.tsx`, alongside `physicsNotesFile`, add a `chemistryNotesFile` mapping for Chemistry chapters and render the same iframe / fullscreen link pattern:

```tsx
const CHEMISTRY_NOTES_FILES: Record<string, string> = {
  'some-basic-concepts': '01-some-basic-concepts.html',
  'atomic-structure': '02-atomic-structure.html',
  'chemical-bonding': '03-chemical-bonding.html',
  'states-of-matter': '04-states-of-matter.html',
  'chemical-thermodynamics': '05-chemical-thermodynamics.html',
  'chemical-equilibrium': '06-chemical-equilibrium.html',
  'ionic-equilibrium': '07-ionic-equilibrium.html',
  'redox-electrochemistry': '08-redox-electrochemistry.html',
  'chemical-kinetics': '09-chemical-kinetics.html',
  'solutions-colligative': '10-solutions-colligative.html',
  'solid-state': '11-solid-state.html',
  'surface-chemistry': '12-surface-chemistry.html',
  'periodic-table': '13-periodic-table.html',
  'hydrogen-s-block': '14-hydrogen-s-block.html',
  'p-block-13-14': '15-p-block-13-14.html',
  'p-block-15-18': '16-p-block-15-18.html',
  'd-f-block': '17-d-f-block.html',
  'coordination-compounds': '18-coordination-compounds.html',
  'metallurgy': '19-metallurgy.html',
  'qualitative-salt-analysis': '20-qualitative-salt-analysis.html',
  'environmental-chemistry': '21-environmental-chemistry.html',
  'goc': '22-goc.html',
  'stereochemistry': '23-stereochemistry.html',
  'hydrocarbons': '24-hydrocarbons.html',
  'aromatic-hydrocarbons': '25-aromatic-hydrocarbons.html',
  'haloalkanes-haloarenes': '26-haloalkanes-haloarenes.html',
  'alcohols-phenols-ethers': '27-alcohols-phenols-ethers.html',
  'aldehydes-ketones-acids': '28-aldehydes-ketones-acids.html',
  'amines-diazonium': '29-amines-diazonium.html',
  'biomolecules-polymers': '30-biomolecules-polymers.html',
  'chemistry-everyday-life': '31-chemistry-everyday-life.html',
  'named-reactions': '32-named-reactions.html',
  'organic-practical': '33-organic-practical.html',
};
```

And in the JSX where `physicsNotesFile` is rendered (around line 350 of `src/app/iit/chapters/[chapterId]/page.tsx`):

```tsx
const notesSrc = physicsNotesFile
  ? `/iit/physics-notes/chapters/${physicsNotesFile}`
  : chemistryNotesFile
    ? `/iit/chemistry-notes/chapters/${chemistryNotesFile}`
    : null;
```

Then replace `/iit/physics-notes/chapters/${physicsNotesFile}` with `{notesSrc}` in both the `<a href={notesSrc}>` and `<iframe src={notesSrc} />`.

## 3. Adding a Link on the IIT Hub / Revision Notes Page
Add a card or button linking to `/iit/chemistry-notes/index.html`:

```tsx
<a
  href="/iit/chemistry-notes/index.html"
  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#3B82F6] text-white text-sm font-bold shadow-sm hover:opacity-95 transition"
>
  <span>Open Complete Chemistry Notes (33 Chapters)</span>
</a>
```
