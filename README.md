# Wedding Invitation Website | Dr. Sumayya & Mohammad

A luxury, minimal, and romantic wedding invitation website built with vanilla **HTML5, CSS3, and JavaScript**. Zero frameworks, zero external dependencies, no build steps, and ready to deploy directly to **GitHub Pages**.

---

## 📋 Wedding Event Details

| Item | Detail |
| :--- | :--- |
| **Arabic Calligraphy** | بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ (*Bismillahir Rahmanir Raheem*) |
| **Bismillah Translation** | *In the name of Allah the most beneficent and the most merciful* |
| **Bride's Parents (Hosts)** | **Mr. Siddique MP & Mrs. Fousiya KVP** |
| **Bride's Residence** | Jisthimahal, Koyilandivalappu, Vatakara |
| **Invitation Line** | *"We cordially invite your esteemed presence and blessing with family on the auspicious occasion of the Marriage Ceremony of our Daughter"* |
| **Bride** | **Dr. Sumayya** |
| **Groom** | **Mohammad** |
| **Groom's Parents** | **S/o. Mr. Ashraf K & Mrs. Sulaikha Ashraf** |
| **Groom's Residence** | Dofar house, Ilahiya Masjid road, Kottakkal |
| **Invocation** | **INSHA ALLAH** |
| **Marriage Ceremony Date**| **11 January 2027, Monday** (3 Sha'ban 1448 AH) |
| **Marriage Ceremony Time**| **11.00 AM** |
| **Event Venue** | **SHADI MAHAL AUDITORIUM**, Customs Road, Vatakara, Kerala |
| **Special Thanks** | **Muhammed Shareef, Salman KVP**, KVP Family & MP Family |

---

## 🎨 Complete Experience & User Flow

1. **Page-Load Intro Loader**:
   - Clean ivory screen with an elegant self-drawing gold circle ring and the couple's monogram initials (`S & M`).
   - Automatically preloads fonts and audio assets, then softly fades out.
2. **Landing Hero (3D Interactive Wax Seal Envelope)**:
   - Centered closed ivory envelope with a realistic 3D wax seal (burgundy gradients, embossed "S&M" monogram initials, subtle wobble on hover, and pulsing gold aura).
   - Couple title: "Dr. Sumayya & Mohammad", date subtitle, and keyboard-accessible tap cue (`Enter`/`Space`).
3. **Seal Break, Sparkle Burst & Transition Loader**:
   - Tapping the wax seal triggers an explosion of 22 radiant golden sparkles radiating from the seal center.
   - Wax seal cracks and shatters while the envelope flap folds back in 3D (`rotateX(180deg)`).
   - A short, majestic transition aura spinner (~1.4s) presents the transition smoothly without any abrupt visual jumps.
   - Background music initiates immediately on this user click gesture.
4. **Pixel Reveal for Main Invitation**:
   - The main invitation card emerges using a **pixel-to-clear resolution** effect: starts as stylized mosaic pixel tiles with heavy blur and progressively sharpens outward into the crisp parchment invitation.
   - Runs **only once** upon the initial envelope opening; all subsequent sections down the page utilize smooth scroll fade/slide animations.
5. **Background Atmosphere (Bokeh Sparkles & Rose Petals)**:
   - 60fps HTML5 canvas rendering slow-drifting golden bokeh particles and velvet burgundy rose petals with depth-of-field blur and varying opacities.
   - Automatically caps particle count on mobile screens, pauses when tab is inactive (`document.hidden`), and respects `prefers-reduced-motion`.
6. **Live Real-Time Countdown**:
   - Live countdown to Monday, 11 January 2027 at 11:00 AM IST with flip-fade animated digit changes.
   - When zero is reached, presents a celebratory message: *"Today is the day!"*.
7. **Centered Venue Showcase & Google Maps**:
   - Clean, centered single-venue card for Shadi Mahal Auditorium with an embedded responsive Google Maps iframe and a gold-shimmer "Open in Google Maps" button.
8. **Micro-Interactions**:
   - **Scroll Progress**: Thin gold gradient bar at the top of the viewport tracking reading progress.
   - **Buttons**: Gold shimmer light sweep, hover lift, soft glow, and physical press-down (`:active`).
   - **Touch Devices**: Mobile tap ripple feedback (`pointerdown`) with touch-friendly `:active` states.
   - **Audio Toggle**: Floating button with animated equalizer soundbars and `localStorage` memory.
   - **Web Audio Fallback**: Built-in acoustic harp chord generator that plays ambient music out-of-the-box even before an MP3 file is uploaded.

---

## 🛠️ Where to Edit Names, Date & Venue

All editable parameters are centralized at the very top of [`script.js`](file:///c:/Users/Fayiz/Desktop/Freelance%20Work/Sumayya/script.js) inside the `WEDDING_CONFIG` object:

```javascript
const WEDDING_CONFIG = {
  bride: {
    fullName: "Dr. Sumayya",
    parents: "Mr. Siddique MP & Mrs. Fousiya KVP",
    residence: "Jisthimahal, Koyilandivalappu, Vatakara"
  },
  groom: {
    fullName: "Mohammad",
    parents: "S/o. Mr. Ashraf K & Mrs. Sulaikha Ashraf",
    residence: "Dofar house, Ilahiya Masjid road, Kottakkal"
  },
  weddingEvent: {
    dateISO: "2027-01-11T11:00:00+05:30", // Edit ISO date for countdown
    dateFormatted: "Monday, 11 January 2027",
    hijriDate: "3 Sha'ban 1448 AH",
    timeFormatted: "11:00 AM",
    venueName: "Shadi Mahal Auditorium",
    venueAddress: "Customs Road, Vatakara, Kerala",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shadi+Mahal+Auditorium+Customs+Road+Vatakara"
  }
};
```

Corresponding markup can also be directly updated in [`index.html`](file:///c:/Users/Fayiz/Desktop/Freelance%20Work/Sumayya/index.html).

---

## 🚀 GitHub Pages Deployment Steps

1. Create a repository on [GitHub](https://github.com) (e.g., `wedding-invitation`).
2. Run in terminal:
   ```bash
   git init
   git add .
   git commit -m "Wedding invitation for Dr. Sumayya & Mohammad"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/<REPO-NAME>.git
   git push -u origin main
   ```
3. In GitHub, go to **Settings > Pages**.
4. Under **Build and deployment > Branch**, choose `main` branch and `/ (root)` folder, then click **Save**.
5. Your website is live at `https://<YOUR-USERNAME>.github.io/<REPO-NAME>/`.
