# Nur Du'a · نور الدعاء

**A pocket app for ease of access and daily asking Allah for help.**
Version 1.0 · Done by **MohdRiduan**

Nur Du'a opens straight to five categories — no login, no account, works offline once loaded:

| Category | Du'as | Covers |
|---|---|---|
| Daily Du'a | 87 | Waking, sleeping, dressing, toilet, wudu, home, mosque, adhan, food, social life, commute, study, morning & evening adhkar |
| After Prayer Du'a | 21 | Istighfar, tasbih, Ayat al-Kursi, al-Mu'awwidhat, tashahhud, salawat, qunut, witr |
| Prophetic Du'a | 58 | Forgiveness, anxiety & distress, protection, provision, guidance, istikhara, character, health |
| Quranic Du'a | 68 | Rabbana / Rabbi du'as and the du'as of the prophets |
| Special Du'a | 55 | Travel, illness, death & grief, marriage, children & birth, hardship, failure, weather, Ramadan, Hajj & Eid |
| **Total** | **289** | |

Each du'a has its own page: unique geometric header, Arabic (Amiri font, RTL), transliteration, translation, when & why, source, tags, plus **Save**, **Copy**, **Copy Arabic only**, **Share** and **Next**.
Extras: Du'a of the Day, Random du'a, search, topic filter chips, favourites, recently viewed, Arabic/translation font size, transliteration on/off, light/dark/auto theme.

## Accuracy

- **Qur'an:** every Qur'anic passage was compared letter-by-letter *and* with vowels against the Tanzil Mushaf text (`tools/verify_quran.py`, `tools/verify_tashkeel.py`).
- **Hadith:** du'as were compared against the Arabic of Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasa'i, Ibn Majah and Malik (`tools/verify_hadith.py`), and hadith gradings were reviewed (`tools/grades.py`). Narrations graded weak by al-Albani were removed or are labelled in their source line.
- Some entries come from other books (Musnad Ahmad, al-Adab al-Mufrad, al-Hakim, Ibn Hibban, al-Bayhaqi) and were checked by hand only.
- Please have a trusted teacher review before wide distribution, and send corrections.

## Project layout

```
src/data/*.js     ← the du'a content (one file per category) — edit here
src/app.html      ← the whole app (HTML + CSS + JS), data is injected at build
src/sw.js         ← offline service worker
build.js          ← builds dist/ (validates every entry)
dist/             ← deployable site (index.html is fully self-contained)
wrangler.jsonc    ← Cloudflare Workers static-assets config
deploy.ps1 / .sh  ← one-command GitHub push + Cloudflare deploy
```

## Add a new du'a

Open the right file in `src/data/` and add one entry:

```js
["Subcategory", "Tag1,Tag2", "Title",
 "Arabic text with tashkeel",
 "Transliteration",
 "English translation",
 "When & why it is recited",
 "Source, e.g. Ṣaḥīḥ Muslim 2723"],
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
اللَّهُمَّ تَقَبَّلْ مِنَّا — Nur Du'a v1.0 · MohdRiduan
