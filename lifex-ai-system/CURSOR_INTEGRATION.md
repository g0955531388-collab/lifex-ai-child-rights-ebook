# Cursor Integration Brief — Central Smart Engine for the Lifex-AI System
# تعليمات لـ Cursor: ربط المنظومة بمحرك ذكي مركزي

## Goal / الهدف
Connect every information element in the system (library books, encyclopedias, guides, measurements, drugs, diseases,
herbs, hazards, contacts, and above all the **personal health profile**) to ONE central smart engine that can:
**search, compare, and cross-reference (intersect)** information across all modules and units.
اربط كل عناصر المنظومة بمحرك مركزي واحد للبحث والمقارنة وتقاطع المعلومات بين كل الوحدات، وخصوصاً الملف الصحي.

## Current data layout / بنية البيانات الحالية
- `data/library.json` — library index: `cats[]`, `books[]` (id, file, cat, icon, title[ar,en], sub, chapters, entries).
- `data/books/<id>.json` — one file per book/encyclopedia/guide. Chapter = `{id, t:[ar,en], ar:[], en:[], fig?, tbl?, warn?, tool?, quiz?, drugs?}`.
  Entry cards live in `chapter.drugs[]` = `[name[ar,en], specialty|brands, overview[ar,en], f1, f2, f3]` with labels in `chapter.lb`.
- `data/bundle.js` — auto-generated `window.__DATA` bundle for double-click/offline use (build with `source/export.js`).
- `index.html` — app shell (loads bundle or fetches JSON). Search index is built in `buildIdx()`; routing is hash-based (`#book-chapter`).

## Tasks for the engine / مهام المحرك
1. **Entity extraction**: build a normalized entity table from all JSON (disease, drug, herb, hazard, measurement, guide-chapter) with ids, bilingual names,
   categories, and synonyms. Persist as `data/index/entities.json` (generated, not hand-edited).
2. **Unified search API**: `search(query, {types, lang, limit})` with Arabic normalization (alef/ya/ta marbuta, tashkeel removal), bilingual matching, ranking.
3. **Compare API**: `compare(a, b)` returns side-by-side fields (indications, cautions, side effects, specialty) for drugs/diseases/herbs.
4. **Intersect / cross-reference**: `intersect(entities[])` finds links: drug↔disease, herb↔drug interactions, drug↔condition contraindications,
   symptom↔specialty, hazard↔population (children, pregnancy). Start from text mentions, then add curated `links.json`.
5. **Health profile (LOCAL ONLY)**: `profile.json` in device storage: conditions, medicines, allergies, pregnancy flag, measurements (BP, glucose, BMI), vaccines.
   The engine reads it to flag interactions/contraindications and to personalize guidance. Encrypt at rest (AES-GCM, key derived from the user PIN via PBKDF2).
6. **Contacts link**: connect emergency contacts / doctor / pharmacy (see the private directory in `app_core.js`) to the profile for one-tap emergency actions.
7. **App linking**: the contact field `link` already accepts `https:`, `tel:`, `mailto:`, `sms:`, `whatsapp:`, `tg:` and `lx://`.
   Define `lx://<module>/<id>` deep links to open other modules of the system.

## Privacy rules (mandatory) / قواعد الخصوصية (إلزامية)
- Contacts and the health profile never leave the device automatically: no analytics, no uploads, no inclusion in public indexes, exports, prints, or shared builds.
- Sharing happens only by explicit user action (export/copy). Keep the hide/show, per-contact hide, PIN lock, and auto-lock on tab hidden.
- The published/shared copy must not contain any personal data; the directory is empty until the user adds entries locally.

## Safety & content rules / سلامة المحتوى
- All medical content is educational and **not yet reviewed by a specialist**; keep disclaimers; require clinical-pharmacist/physician review before publishing.
- Never output doses or diagnoses from the engine; always route to the relevant specialty and emergency guidance.

## Suggested modules / وحدات مقترحة
`engine/normalize.js`, `engine/index.js`, `engine/search.js`, `engine/compare.js`, `engine/links.js`, `engine/profile.js` (encrypted), `engine/contacts.js`, `ui/engine-panel`.
Add unit tests for Arabic normalization, bilingual search, interaction flags (e.g., warfarin + ginkgo), and privacy (no network calls from profile/contacts).

## Accessibility requirements (blind and low-vision users) / متطلبات إمكانية الوصول
- The ticker is JS-driven and must keep moving even when the OS "reduce motion" setting is on; the banner is `aria-hidden` and click/tap toggles it.
- Speech: `a11y.js` provides chunked `speechSynthesis` reading with status messages and fallbacks. Never regress to one long utterance.
  Offer a floating read button, pause/stop, speed, and keep every page fully readable by TalkBack/VoiceOver (headings, landmarks, aria-live status, skip link).
- Search must work with Arabic IME (input, composition, Enter, button).
- The LIFEX-AI logo (`data/logo.webp`) appears in every interface and book.
