---
name: Kasefy
description: A calm Linktree-style Hong Kong tutoring case board.
colors:
  primary-blue: "#2563EB"
  energy-coral: "#FF6B35"
  growth-teal: "#10B981"
  learning-gold: "#FBBF24"
  deep-navy: "#1E293B"
  light-bg: "#F8FAFC"
  card-white: "#FFFFFF"
  on-primary: "#FFFFFF"
  muted: "color-mix(in srgb, #1E293B 64%, #F8FAFC)"
  line: "color-mix(in srgb, #1E293B 12%, #F8FAFC)"
  line-strong: "color-mix(in srgb, #1E293B 22%, #F8FAFC)"
  warn: "#B42318"
  student-fill: "color-mix(in srgb, #FF6B35 16%, white)"
  student-ink: "color-mix(in srgb, #FF6B35 82%, #1E293B)"
  tutor-fill: "color-mix(in srgb, #10B981 16%, white)"
  tutor-ink: "color-mix(in srgb, #10B981 70%, #1E293B)"
  contact-fill: "color-mix(in srgb, #10B981 12%, white)"
typography:
  display:
    fontFamily: "PingFang HK, PingFang TC, Noto Sans TC, Hiragino Sans GB, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "PingFang HK, PingFang TC, Noto Sans TC, Hiragino Sans GB, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.04em"
  title:
    fontFamily: "PingFang HK, PingFang TC, Noto Sans TC, Hiragino Sans GB, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
    letterSpacing: "-0.03em"
  body:
    fontFamily: "PingFang HK, PingFang TC, Noto Sans TC, Hiragino Sans GB, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "PingFang HK, PingFang TC, Noto Sans TC, Hiragino Sans GB, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 400
rounded:
  input: "12px"
  button: "14px"
  card: "18px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary-blue}"
    textColor: "{colors.on-primary}"
    typography: "{typography.title}"
    rounded: "{rounded.button}"
    padding: "0 18px"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.deep-navy}"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "48px"
  fab:
    backgroundColor: "{colors.primary-blue}"
    textColor: "{colors.on-primary}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "0 18px 0 16px"
    height: "56px"
  chip:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.deep-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 12px"
  chip-selected:
    backgroundColor: "{colors.deep-navy}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 12px"
  listing-row:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.deep-navy}"
    typography: "{typography.title}"
    rounded: "{rounded.card}"
    padding: "14px 14px 14px 16px"
  input:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.deep-navy}"
    typography: "{typography.body}"
    rounded: "{rounded.input}"
    padding: "11px 12px"
  type-pill-student:
    backgroundColor: "{colors.student-fill}"
    textColor: "{colors.student-ink}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
  type-pill-tutor:
    backgroundColor: "{colors.tutor-fill}"
    textColor: "{colors.tutor-ink}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
  choice:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.deep-navy}"
    rounded: "{rounded.card}"
    padding: "16px"
  contact-box:
    backgroundColor: "{colors.contact-fill}"
    textColor: "{colors.deep-navy}"
    rounded: "{rounded.card}"
    padding: "14px 16px"
  icon-btn:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.deep-navy}"
    rounded: "{rounded.input}"
    size: "40px"
    width: "40px"
    height: "40px"
---

# Design System: Kasefy

## Overview

**Creative North Star: "The Light Case Board"**

The Light Case Board is a calm, phone-first workspace: a Linktree-style column of cases on Light BG, Deep Navy type, and one Primary Blue action. The row is the product. Search, type chips, and a single filter stay secondary. Posting lives on one blue FAB. The lockup (K-with-arrow mark + Kasefy + 幫補習老師穩定搵 **case**) is the only brand moment on the list.

Personality is direct and quiet. White cards sit on a cool slate ground with a soft navy-tinted lift — not cream paper, not a marketing hero. Energy Coral is a pinpoint: the word “case” in the tagline and the student-case pills. Growth Teal marks tutor offers, success, and revealed contact. Learning Gold exists only as the spark on the mark.

The system rejects the previous cream / serif / ink / green look. Chrome is Traditional Chinese (Hong Kong) from `app/copy/zh-HK.ts`; listing titles and body may be whatever the poster wrote. Keyboard focus is a 3px Primary Blue ring. Motion is a short lift on tappable rows, and it stops when the visitor prefers reduced motion.

**Key Characteristics:**
- Centered ~440px list; the submit form widens to 880px (copy left, controls right)
- One Primary Blue action language (FAB, 繼續, 提交審核, 顯示聯絡)
- Coral on “case” and student pills; teal on tutor pills and success / revealed contact
- Gold only on the mark spark
- CJK stack: PingFang HK / PingFang TC / Noto Sans TC / -apple-system
- Card 18px, buttons 14px, inputs 12px, chips / FAB 999px
- Navy-tinted card shadow; blue glow on the FAB
- No English chrome

## Colors

A cool light workspace: navy type, white cards, one blue action, coral and teal as type signals, gold as a spark only.

### Primary
- **Primary Blue** (`{colors.primary-blue}`): The only action color. FAB 刊登個案, 繼續, 提交審核, 顯示聯絡, filter-done, links, progress fill, caret, and the focus ring. Not a page fill, not a pill fill.

### Secondary
- **Energy Coral** (`{colors.energy-coral}`): The word “case” in the tagline (`.accent-case`) and the student-case type pill. A matching signal, not a second primary.

### Tertiary
- **Growth Teal** (`{colors.growth-teal}`): Tutor-offer type pills, the success check, and the revealed-contact box. The “it’s done / you can reach them” color.
- **Learning Gold** (`{colors.learning-gold}`): The spark on the K-with-arrow mark only. Never a chip, button, or large fill.

### Neutral
- **Deep Navy** (`{colors.deep-navy}`): All type, selected type chips, and the hairline mix source.
- **Light BG** (`{colors.light-bg}`): Page ground and `theme-color`.
- **Card white** (`{colors.card-white}`): Cards, inputs, chips, icon buttons.
- **On Primary** (`{colors.on-primary}`): Type on Primary Blue and on selected navy chips.
- **Muted** (`{colors.muted}`): Taglines, meta, placeholders, chevrons, progress labels (Deep Navy 64% into Light BG).
- **Line** (`{colors.line}`): Default hairlines (Deep Navy 12% into Light BG).
- **Line Strong** (`{colors.line-strong}`): Input and ghost-button strokes (Deep Navy 22% into Light BG).
- **Warn** (`{colors.warn}`): Form error text only.

### Named Rules
**The One Blue Action Rule.** Primary Blue is the action. It is not chrome, not a pill, not a background.

**The Coral Case Rule.** Energy Coral is reserved for the word “case” and student-case pills. It is not a second brand fill.

**The Gold Spark Rule.** Learning Gold appears only on the mark spark, never as a large fill.

## Typography

**Display Font:** PingFang HK (PingFang TC, Noto Sans TC, Hiragino Sans GB, -apple-system)
**Body Font:** The same CJK stack
**Label/Mono Font:** None; labels use the same sans

**Character:** One HK-capable system sans. Tight negative tracking on titles. Weight 700 on the wordmark and page titles, 650 on rows and primary actions. No serif, no separate display face.

### Hierarchy
- **Display** (700, 1.55rem, line-height 1.1, tracking -0.04em): The Kasefy wordmark in the lockup.
- **Headline** (700, 1.6rem on case titles / 1.45rem on form step titles, line-height 1.2, tracking -0.04em): The case `h1` and wizard step title.
- **Title** (650, 1rem, tracking -0.03em): Listing row titles, filter heading, recap heads, choice titles, primary button and FAB weight.
- **Body** (400, 16px, line-height 1.45): Page copy, inputs, description. Case body preserves poster line breaks.
- **Label** (400, 0.92rem on field labels; 0.88rem tagline; 0.85rem meta pills; 0.82rem row meta; 0.72rem / 650 type pills): Captions, chips, and field names. No uppercase, no letter-spacing shout.

### Named Rules
**The One Stack Rule.** Every surface uses PingFang HK / PingFang TC / Noto Sans TC / -apple-system. Do not introduce a serif or a Latin display face.

**The Cantonese Chrome Rule.** Interface words live in `app/copy/zh-HK.ts`. Do not add English chrome. Listing content may stay in the poster’s language.

## Layout

Phone-first Linktree column. The default shell is `width: min(100%, 440px)`, centered, with 20px horizontal padding and 20px / 32px vertical padding. A directory that has the FAB adds 112px bottom padding so the last row clears the control.

Vertical rhythm is a tight grid: 6–8px inside chips and meta, 10px between listing rows, 14px in the directory stack and form fields, 20px between wizard blocks. The topbar is a lockup plus optional close; on the home list (no close) the lockup centers.

At `min-width: 880px` only `.shell-wide` (the submit form) grows to 880px. The wizard becomes two columns: 240px sticky copy (progress, title, lede) and the controls. Wizard nav stops being sticky. The directory and case detail stay in the 440px column on desktop — they do not become a classifieds grid.

The FAB is `position: fixed` at 20px from the right and bottom (plus safe-area). It is the posting path; it is not a nav bar.

## Elevation & Depth

Hybrid: most chrome is flat (search, chips, ghost buttons). Cards, listing rows, and the filter panel lift with a navy-tinted double shadow. The FAB uses a blue glow so the one action reads as the only floating object. Selected wizard choices use the focus ring as their selected state, not a drop shadow.

### Shadow Vocabulary
- **Card lift** (`box-shadow: 0 1px 2px color-mix(in srgb, #1E293B 8%, transparent), 0 10px 28px color-mix(in srgb, #1E293B 6%, transparent)`): Listing rows, filter panel, and any raised white card.
- **FAB glow** (`box-shadow: 0 8px 24px color-mix(in srgb, #2563EB 38%, transparent)`): The posting FAB only.
- **Focus / selected choice** (`box-shadow: 0 0 0 3px color-mix(in srgb, #2563EB 35%, transparent)`): `:focus-visible` on all controls, and `aria-pressed="true"` on wizard choice cards.

### Named Rules
**The Soft Navy Lift Rule.** Shadows are navy-tinted and diffuse. No hard offset, no black slab, no neobrutalist outline.

## Shapes

Three working radii, used on purpose: 18px for cards, rows, filter panel, choice cards, recap, and contact box; 14px for rectangular buttons; 12px for inputs, selects, textareas, and the 40px icon-close button. Chips, type pills, meta pills, the FAB, and the 3px progress track are fully round (999px). The success mark is a 44px circle.

Borders are 1px hairlines (`{colors.line}` on cards and chips, `{colors.line-strong}` on fields and ghost buttons). Pressed wizard choices thicken to 1.5px Primary Blue. Listing rows tint their border toward blue on hover.

## Components

Quiet, tappable, phone-sized. Primary fills are blue and rare. Everything else is a white surface with a hairline.

### Buttons
- **Shape:** 14px radius, min-height 48px
- **Primary:** Primary Blue fill, on-primary type, padding 0 18px, weight 650. Used for 繼續, 提交審核, 顯示聯絡, 完成. Disabled at 55% opacity.
- **Hover / Focus:** No extra hover fill. Focus is the 3px blue ring. Wizard primary grows to fill remaining nav width, max 220px, pushed right.
- **Ghost / Secondary:** Transparent, Deep Navy type, 1px line-strong, padding 0 16px. 清除, 上一頁.

### Chips
- **Style:** White, 1px line, fully round, 8px 12px, 0.9rem. Type filters (全部 / 學生個案 / 導師) and the 篩選 button share this silhouette.
- **State:** Selected chip is Deep Navy fill with white type. Active filter button is blue type and blue border, with a 7px blue dot when a filter is on.

### Cards / Containers
- **Corner Style:** 18px
- **Background:** Card white on Light BG
- **Shadow Strategy:** Card lift (see Elevation)
- **Border:** 1px line; hover on listing rows mixes 35% Primary Blue into the line
- **Internal Padding:** 14px 16px typical; listing rows 14px 14px 14px 16px
- **Motion:** Hover `translateY(-2px)` in 180ms `cubic-bezier(0.22, 1, 0.36, 1)`; active `scale(0.992)`; none under `prefers-reduced-motion`

### Inputs / Fields
- **Style:** Card white, 12px radius, 1px line-strong, padding 11px 12px, caret Primary Blue, placeholder muted. Search adds a 18px muted icon and 42px left padding.
- **Focus:** 3px Primary Blue ring (`:focus-visible`)
- **Error:** Warn red text under the field. No red border token in the build.

### Navigation
- **Home:** Lockup centered, no back. FAB is the only persistent action.
- **Case:** Compact lockup (40px mark), muted 返回列表 with a back chevron.
- **Submit:** Compact lockup plus 40px icon-close to the list. Form progress is a muted `n / 5 · step` label over a 3px round track with Primary Blue fill — a progress meter, not a kicker.

### Listing row
The signature control. Taller card (~16–18px padding): title wraps to two lines with chevron top-right; type pill plus muted `subject · level` on the next line; district on its own muted line; footer row with normalised fee (`$250 每小時`) left and lesson duration (`1小時30分鐘`) right. Tapping opens `/cases/:slug`. Static preview on the submit recap drops the chevron and the hover lift.

### Type pills
Fully round, 4px 8px, 0.72rem, weight 650. Student uses the coral tint pair; tutor uses the teal tint pair. Same pills on the row and on the case detail.

### Choice cards
18px white cards, 1.5px line, 16px padding. Selected (`aria-pressed="true"`) gets a Primary Blue border plus the focus ring.

### Contact box / success
Revealed contact is a teal-tinted 18px box (Growth Teal 12% on white, teal-mixed border). Success uses a 44px teal-tint circle with a check, then the headline. Both are “complete” states, not extra primaries.

### FAB
Fully round, 56px min-height, Primary Blue, plus icon + 刊登個案, blue glow, safe-area pinned. The only floating control.

## Do's and Don'ts

### Do:
- **Do** keep the directory in a centered ~440px column with stacked rows and one blue FAB.
- **Do** widen only the submit shell to 880px at `min-width: 880px`, copy left and controls right.
- **Do** use Primary Blue for FAB, 繼續, 提交審核, and 顯示聯絡 — and almost nowhere else as a fill.
- **Do** color the word “case” in the tagline with Energy Coral, and student pills with the coral tint pair.
- **Do** color tutor pills and revealed contact / success with Growth Teal tints.
- **Do** pull chrome copy from `app/copy/zh-HK.ts` in zh-HK.
- **Do** use the K-with-arrow mark (coral / blue / teal / gold spark), 64px on home and 40px compact.

### Don't:
- **Don't** bring back cream grounds, serif type, ink greens, or the book-and-K mark.
- **Don't** use Learning Gold as a chip, button, banner, or large fill.
- **Don't** make Energy Coral a second primary or a page background.
- **Don't** add English chrome (Home, Submit, Contact, Filter as UI labels).
- **Don't** stretch the case list into a multi-column classifieds grid.
- **Don't** use hard offset shadows or black drop shadows.
- **Don't** invent kickers or eyebrows above headings; the form’s `n / 5 · step` line is progress, not a section label.
