# Othmane SVT — website concept (SVT, 2BAC)

> **Unofficial demonstration.** This repository contains an unsolicited showcase website concept ("site vitrine")
> proposed by [Mansour Technologies](https://mansourtechnologies.com/) for Othmane SVT, teacher of SVT
> (sciences de la vie et de la Terre) for the second year of the Moroccan bac. It is **not** the teacher's official
> website and does not imply any commission, partnership or endorsement.

Live preview: https://mansour-technologies.github.io/othmane-svt-website-concept/

## Concept — « Document 1 »

Moroccan Bac SVT papers present every figure as a numbered *Document*. The page borrows that convention: each section is
a document plate (Document 1 → 7) with fine annotation rules, italic figure captions and a handwritten red note — the
way he annotates his own worksheets with a stylus. It is built from **his** material:

- **His face, his colours.** The hero is the official image of his video *La description* (méthodologie de réponse):
  black T-shirt, arms crossed, on the bottle-green band of his own thumbnails. The page green (#124D28) is measured on
  that band; the red is the red of his handwritten titles; the glowing green of the dark sections is the backlight of
  his studio.
- **His words, sourced.** « نبسط ليك مادة SVT حتى تنجح فالباك » (his bio), « Lives • Exercices • Corrections »,
  « Observer · Décrire · Répondre », his self-check grid « Compris · À revoir · Pas encore travaillé »,
  « عندنا خدمة بزاف ماديرو », « من دابا للوطني », and his offer « شرح الدروس بالترتيب · تصحيح التمارين · تحضير للامتحان الوطني ».
- **His programme.** The « Programme » section is a geological section: one stratum per lesson he has actually
  published on (ATP & muscle, information génétique, génétique humaine, lois statistiques, pollution, méthodologie),
  down to the bedrock: the national exam.

Sections: Hero · Othmane · La méthode · Programme · Vidéos (+ Instagram) · S'inscrire · Contact.
No forms, no accounts, no prices, no `localStorage`.

## Official images (policy)

No permission has been granted for his photos, so **nothing is rehosted**. Every image of him is YouTube's own image,
hotlinked from `i.ytimg.com`, and is always the **play control of that same official video** (a `<button>` labelled
"Lire la vidéo officielle : <title>", credit "Image : vidéo officielle YouTube — Othmane SVT"; on click it becomes a
`youtube-nocookie.com` iframe; if the image fails, a typographic panel takes over and still plays the video).
Instagram posts are shown through Instagram's official embed, loaded only after a click.

### Assets to replace on approval

| Placement | Current (official) | Recommended replacement / permission needed |
|---|---|---|
| Hero portrait | `Qxp4_OUUDZE` maxresdefault (La description) | Original studio portrait of this thumbnail, without graphics |
| Document 2 — Othmane | `TtuS4z9Nytw` maxresdefault (Short, welcome) | HD photo in his green-lit studio, or the desk/corkboard scene of his ATP & muscle reel |
| Document 3 — méthode | `oVz4Hb3cI08` maxresdefault (Short, tablet grid) | Clean close-up of his tablet and stylus on one of his worksheets |
| Document 5 — vidéos | `6__LSS-zibw`, `xdp2bG0PQXQ`, `gH9ezIIECQ0`, `-P6qG_NFXUw` | Keep (official thumbnails) or his choice of lessons. Covers whose worksheet header prints his phone number were avoided or cropped (Document 3 is cropped below the header). |
| Document 6 — offre | `_NAKbd-tb4M` maxresdefault (Short « Offre Othmane SVT ») | His current offer visual |
| Instagram | embeds of `DgJDMlkMsEC`, `DeNIZOHMNTv`, `DfIST4VDFmm` (on click) | His choice of posts |
| Signature | « Othmane_SVT » set in Nanum Pen Script | His own handwritten « Othmane_SVT » logo as SVG |
| WhatsApp | `links.whatsapp = null` (button hidden) | His registration number, on approval |

## WhatsApp

The WhatsApp number is to be inserted on the teacher's approval. Set `links.whatsapp` in `src/data/site.ts` (digits,
international format). While the value is `null`, the WhatsApp button is not rendered and the Instagram message button
stays primary. No phone number is written anywhere in the site.

## Stack

Astro (static output) · TypeScript · CSS custom properties · a few lines of vanilla TS (menu dialog, scroll-spy, reveal
on scroll, click-to-play posters, click-to-load Instagram embeds) · self-hosted fonts via Fontsource (Barlow Condensed,
Alexandria, Instrument Serif, Nanum Pen Script) · Playwright tests · GitHub Pages via Actions.

## Development

```bash
npm ci
npm run dev          # http://localhost:4321/othmane-svt-website-concept/
npm run build        # static output in dist/
npm test             # Playwright against a local server mirroring GitHub Pages
npm run test:live    # Playwright against production
node tools/og.mjs    # re-render public/og.png
```

Deployment: every push to `main` builds and deploys with `.github/workflows/deploy.yml` (Node 22, Pages
`build_type=workflow`).

## Known limitations

- His surname is not public on his accounts; the site uses his own brand name, « Othmane SVT ».
- Prices, schedules and the registration process beyond « write to him » are not public and are not shown.
- Images depend on YouTube's thumbnail service (with a typographic fallback).

## Rights

All rights reserved — Mansour Technologies. Concept digital proposé par Mansour Technologies
(https://mansourtechnologies.com/). Names, words and images of Othmane SVT belong to him.
