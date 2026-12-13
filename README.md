# Nur Du'a · نور الدعاء

**A pocket app for ease of access and daily asking Allah for help.**
Version 2.0.1 (13 Dec 2026) · Done by **MohdRiduan**

Live at **nurdua.listedin.org** – deployed automatically from this repo by Cloudflare Workers Builds.

Nur Du'a opens straight to its sections — no login, no account, works offline once loaded:

| Section | Du'as | Covers |
|---|---|---|
| Daily Du'a | 86 | Waking, sleeping, dressing, toilet, wudu, home, mosque, adhan, food, social life, commute, study, morning & evening adhkar |
| Solat Du'a | 41 | After salam, tasbih, Ayat al-Kursi & the Quls, iftitah, ruku' & sujud, tashahhud, Qunut, Qunut Nazilah, Witr, Istikharah, Jenazah, Istisqa', Tahajjud, Dhuha |
| Prophetic Du'a | 102 | Prophet Muhammad ﷺ (forgiveness, distress, protection, provision, guidance, character, health) + du'as of 15 prophets and pious people of the Qur'an, grouped by prophet with the story |
| Quranic Du'a | 40 | Rabbana / Rabbi du'as of the believers, and du'as Allah taught the Prophet ﷺ |
| Special Du'a | 60 | Ramadan & seasons (hilal, iftar, Laylatul Qadr, Rajab & Sha'ban, welcoming Ramadan), Hajj & Eid, Qur'an & gatherings (Khatam, Rabitah, Tawassul), travel, illness, death & grief, marriage, children, hardship, failure, weather |
| Collated Du'a | 2 sets | After-Prayer Wirid (Short 7 / Medium 16 / Long 28 steps) and Du'a after Congregational Prayer (16 du'as) |
| **Total** | **329** | |

## What's new in 2.0.1 (13 Dec 2026)

- **Simpler home:** a slim "Nur Du'a" title band (dark blue, gentle falling snow), a compact Du'a of the Day strip, then **6 buttons in a 2 × 3 grid** that each open (+/−) to their sub-groups, with the search bar right below:
  - **Daily & Prayer** – Daily Du'a, Solat Du'a, After-Prayer Wirid, after congregational prayer, morning & evening, sleeping
  - **Qur'an & Sunnah** – Prophet Muhammad ﷺ, Prophets & Pious, Rabbana · Quranic
  - **Occasions** – Ramadan & seasons, travel, illness, grief, marriage, children, hardship, Hajj & Eid… plus Majlis Du'a and Tahlil Ringkas
  - **Saved** – favourites and recently viewed
  - **Niat** – bersuci, solat fardhu & sunat, puasa, zakat, haji & umrah, korban & aqiqah
  - **Adab** – *new*: 15 etiquettes of du'a from the Qur'an and authentic hadith (before you ask, while asking, best times, what to avoid)
- Metallic dark-blue buttons with a light sheen passing over them.
- Total counts removed from the home screen.

## What's new in 1.2.0 (30 Nov 2026)

- Prophetic Du'a now has two groups: **Prophet Muhammad ﷺ** and **Du'a of the Prophets & Pious in the Qur'an** — Adam, Nuh, Hud, Ibrahim, Lut, Ya'qub, Yusuf, Shu'ayb, Musa, Sulayman, Ayyub, Yunus, Zakariyya, 'Isa, plus Asiyah, the mother of Maryam, the Queen of Sheba, the People of the Cave and others — each with **The story** behind it.
- **Solat Du'a** replaces "After Prayer Du'a" and gathers all prayer-related du'as, with a direct link to the After-Prayer Wirid.
- **Collated Du'a**: After-Prayer Wirid + a new 16-du'a finale for after congregational prayer.
- New: Qunut Nazilah, Istisqa', Jenazah (4th takbir), Iftitah, between the sujud, Dhuha, Rajab & Sha'ban, welcoming Ramadan, Iftar (popular wording), Khatam al-Qur'an, Rabitah, Tawassul.
- **Popular du'as** shortcuts on the home page.
- Stable IDs (from titles); old bookmarks and links from v1.0/1.1 are redirected automatically.
- Not included: Nurun Nubuwwah, Kanzul 'Arsy, Hizbul Bahr, Jawshan Kabir (long later compositions; texts and virtues not verifiable from the Qur'an or authentic hadith).

## What's new in 1.1

- After-Prayer Wirid: compilation of du'a after prayers in Short / Medium / Long, with tap counter and progress bar (`src/data/wirid.js`).
- Cartoon-style Islamic scene (mosque, lanterns, crescent) on the home page.
- Blessing note: 🤲 May it bring benefit and goodness with the permission of Allah SWT. Semoga bermanfaat dan berguna dengan izin Allah SWT.

## Accuracy

- **Qur'an:** every Qur'anic passage was compared letter-by-letter *and* with vowels against the Tanzil Mushaf text (`tools/verify_quran.py`, `tools/verify_tashkeel.py`).
- **Hadith:** du'as were compared against the Arabic of Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasa'i, Ibn Majah and Malik (`tools/verify_hadith.py`), and hadith gradings were reviewed (`tools/grades.py`). Narrations graded weak by al-Albani were removed or are labelled in their source line.
- Some entries come from other books (Musnad Ahmad, al-Adab al-Mufrad, al-Hakim, Ibn Hibban, al-Bayhaqi) and were checked by hand only.
- Please have a trusted teacher review before wide distribution, and send corrections.

## Project layout

```
src/data/*.js     ← the du'a content (one file per section) — edit here
src/data/compilations.js ← After-Prayer Wirid & congregational du'a sequences
src/app.html      ← the whole app (HTML + CSS + JS), data is injected at build
src/sw.js         ← offline service worker
build.js          ← builds dist/ (validates every entry)
dist/             ← deployable site (index.html is fully self-contained)
wrangler.jsonc    ← Cloudflare Workers static-assets config
deploy.ps1 / .sh  ← one-command GitHub push + Cloudflare deploy
```

## Add a new du'a

Open the right file in `src/data/` (daily, solat, prophetic, quranic, special) and add one entry:

```js
["Subcategory", "Tag1,Tag2", "Title",
 "Arabic text with tashkeel",
 "Transliteration",
 "English translation",
 "When & why it is recited",
 "Source, e.g. Ṣaḥīḥ Muslim 2723",
 "Optional: the story / context"],
```

Then run `node build.js`. The build stops with a clear message if a field is missing. Tags power the filter chips — reuse existing ones (Morning, Evening, Sleep, Travel, Food, Forgiveness, Protection, Gratitude, Anxiety, Health, Family, Children, Marriage, Grief, Hardship, Provision, Knowledge, Guidance, Prayer, Character).

## Change the colour theme

All colours are CSS variables at the top of `src/app.html`:

- `:root { --teal, --plum, --gold, --bg, --card … }` — light theme
- `[data-theme=dark] { … }` — dark theme
- Category gradients: the `CATS` array in the script (`c1`, `c2` per category)

Rebuild with `node build.js`.

## Publish (GitHub + Cloudflare)

One-time setup on your PC: install Node.js, Git and GitHub CLI, then `gh auth login` and `npx wrangler login`.

```powershell
powershell -ExecutionPolicy Bypass -File .\deploy.ps1
```

This builds, creates/pushes **github.com/myBelieve/nurdua**, and deploys to Cloudflare Workers as **nurdua** (`https://nurdua.<your-subdomain>.workers.dev`).
If `myBelieve` is an organisation, your GitHub account must be a member with permission to create repositories there.

---
اللَّهُمَّ تَقَبَّلْ مِنَّا — Nur Du'a v1.2.0 · MohdRiduan
