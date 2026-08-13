---
name: printforge-design
description: Design pages for PrintForge using the existing Tailwind CSS style.
---

# PrintForge Design

Use Tailwind CSS classes in the JSX. Keep `app/globals.css` limited to the
Tailwind import unless a truly global rule is needed.

## Visual direction

- Clean Apple-inspired light interface: white surfaces, `neutral-900` text,
  `neutral-500` secondary text and `blue-600` accent.
- Use centered `max-w-6xl` page containers with responsive `px-6` padding.
- Hero headings can be `text-5xl`–`text-6xl`; normal page headings should be
  `text-3xl`–`text-5xl` depending on hierarchy.
- Use `tracking-tight`, comfortable `leading-relaxed` body copy and rounded
  blue primary actions.
- On mobile, stack columns and center text; restore the intended horizontal
  layout at the `md` breakpoint.

## Implementation rules

- Preserve the existing information hierarchy and relative placement of page
  elements unless the user asks to change it.
- Prefer semantic `main`, `section`, `h1`, and `h2` elements.
- Do not add packages for simple design work.
- Keep images responsive with `h-auto`, width limits and meaningful alt text.
- Provide visible keyboard focus styles for links and buttons.
