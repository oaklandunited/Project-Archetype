# Mecoy Elementor Kit

`mecoy-kit.json` contains Mecoy's Global Colors, Typography, Layout, and Button defaults
in Elementor's Kit import format.

## How to import

1. WordPress admin → **Elementor → Tools → Import / Export Kit**.
2. Click **Import Kit** → drop `mecoy-kit.json` (or zip the file first if Elementor's
   importer requires `.zip` — most recent versions accept raw JSON).
3. Tick **Site Settings** when asked which parts to import.
4. Submit. The kit overwrites Site Settings → Global Colors / Global Fonts / Layout / Buttons.

## What's inside

- **System colors:** Deep Navy, Slate, Ink, Off-White
- **Custom colors:** Hairline Grey, Muted Slate, Paper White
- **System typography:** Primary (Playfair 600), Secondary (Playfair 500), Text (Inter 400), Accent (Inter 500 UC)
- **Body / H1–H6 defaults** with responsive sizes
- **Button defaults** (Deep Navy, no border-radius, uppercase 13px Inter)
- **Layout:** 1240px content width, 24px widget gap

## What's not inside

This kit only ships **Site Settings**. Templates (header, footer, single, archive,
homepage, contact) need to be built in Elementor's Theme Builder using the layout specs
in `docs/HANDOFF.md`. Once they're built, you can re-export a full kit via
**Tools → Import / Export Kit → Export Kit** to capture the complete system.

## Customization

Open `mecoy-kit.json` in any text editor before import to adjust values:

- Want different brand colors? Update the `system_colors` and `custom_colors` arrays.
- Different font weights? Adjust `typography_font_weight` on each typography entry.
- Wider container? Change `container_width.size`.

Re-import after edits — Elementor will overwrite Site Settings each time.
