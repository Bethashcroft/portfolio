# The Exhibition Train

The portfolio of Beth Ashcroft, a full stack developer working in C#/.NET, SQL, React and TypeScript.

The site is a night train seen from the side, and every carriage is a small museum gallery. You walk along it by scrolling. Outside the windows the day turns to dusk and then night, and the train passes through the places I travelled in 2026.

**Live at [bethashcroft.com](https://bethashcroft.com)**

## On board

| Coach | Gallery | Inside |
| --- | --- | --- |
| Platform | Wigan | An LED departures board and the way in |
| A | The Early Years | History degrees, lunch rushes and a year at a museum |
| B | The Bootcamps | Early projects and the Northcoders apprenticeship |
| C | The Backend Era | Nearly four years of C#/.NET and SQL at HESA and Jisc |
| D | Built on the Road | React apps from 2026, mostly built while travelling |
| E | The Readers Universe | A dome car for my biggest project, with its genre worlds as planets overhead |
| F | The Home Straight | Built at home after the trip: an MCP server in C# for bank data |
| G | Off Duty | The sleeper car: books, football and a map of Europe |
| H | Hire Beth | The dining car, with a contact form that issues you a ticket, or my email address if you'd rather write directly |

## How it's built

There are no 3D, canvas or animation libraries. It's all React components, hand-written CSS and one `requestAnimationFrame` loop.

- **One horizontal track.** The mouse wheel, arrow keys and vertical swipes all move you sideways along the train, with gentle easing.
- **The sky follows you.** As you scroll, the loop blends between colour palettes, one per carriage, and writes them to CSS custom properties. This moves the sun, moon and stars and changes the colour of the land.
- **Scenery that keeps pace.** The hills, trees and telegraph poles are looping CSS animations. Their speed is set through the Web Animations API, so the browser animates them off the main thread.
- **Real windows.** Each window is a see-through gap in the carriage wall, so you see the same moving landscape through every one.
- **A landmark for every stop.** Each carriage has its place's landmark on the horizon: Wigan Pier's mill and the stadium, the 25 de Abril Bridge, the Colosseum, Split's bell tower, Bratislava Castle and the UFO Bridge, Roque Nublo and Teide. They are SVG drawings that fade from one to the next as you cross into a new carriage, and their windows light up after dark.
- **Station displays.** The departures board, each carriage's "Now passing" sign and the journey bar are orange LED panels in the style of real station displays.
- **The same landscape every time.** The scenery is drawn from a seeded random generator, so the server and the browser draw identical hills and towns.
- **Accessible.**
  - Everything works from the keyboard.
  - A pause button stops the scenery.
  - Visitors who choose reduced motion get a still train.
  - The LED boards have screen reader text.
  - The exhibit details open in a native dialog that hands focus back when it closes.
- **Free to run.** The site builds to static pages, the contact form uses EmailJS's free plan, and the conductor runs in the visitor's browser.
- **A way out if it breaks.** If the train ever fails to load, a fallback page offers to try again and lists my email, CV, LinkedIn and GitHub. It's tested in Chromium, Firefox and WebKit, the engine behind Safari.

## The conductor

Press **Ask the conductor** in the bottom corner and ask about my work. The conductor answers and offers to take you to the right carriage.

- **It runs in your browser.** A small sentence-embedding model, bge-small-en-v1.5, runs in a Web Worker through Transformers.js. Nothing you type leaves your device, and there's no server or API key.
- **It can't make things up.** It doesn't generate text. Every answer was written in advance from my CV and this site, each with a set of example questions, and the model picks the answer whose examples mean the closest thing to your question.
- **It knows who you're asking about.** Questions to "you" lean towards the conductor's own answers, and questions about "her" lean away from them. A keyword match settles close calls and rescues one-word questions like "dotnet".
- **It says when it's torn.** If two answers are nearly tied, it gives the best one and offers the other as "Or did you mean…". Anything off-topic gets a polite "not on this line".
- **Measured, not guessed.** On a locked set of 159 questions it had never seen, it picked the right answer first time 92% of the time, and offered it 96% of the time.
- **Take me there.** Each answer can glide the train to the coach or exhibit it mentions and light up its placard.
- **Light until it's needed.** The suggested questions answer instantly. On a desktop, the model only downloads when someone starts typing a question, and it's cached after that. The example questions are embedded ahead of time, so the first answer arrives in a few seconds. Browsers that can't run the model get the keyword matcher instead.
- **It asks before it downloads on a phone.** The download is about 40 MB, so on touch screens, data saver, mobile data or a slow connection, the first typed question asks first. Visitors can download the model or choose quick keyword answers, and switch back to the model later. If the model is already cached, it doesn't ask.

If you change the conductor's example questions, regenerate their embeddings:

```bash
npm run conductor:embed
```

Any example missing from the file still works. The browser just embeds it on the spot, which makes the first answer slower.

## Tech stack

- Next.js 16 (App Router), React 19 and TypeScript
- Hand-written CSS, with Tailwind CSS for base styles
- Lucide icons, with hand-drawn GitHub and LinkedIn icons in the same style
- EmailJS for the contact form
- Transformers.js and bge-small-en-v1.5 for the conductor, loaded from jsDelivr and Hugging Face
- Inter, Fraunces and Barlow Condensed through `next/font`

## Running it locally

You'll need Node.js 20.9 or later. Regenerating the conductor's embeddings with `npm run conductor:embed` needs Node.js 22.18 or later, because the script imports a TypeScript file directly.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

The contact form needs an [EmailJS](https://www.emailjs.com) account. Add your own IDs to a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_EMAIL_SERVICE=your_service_id
NEXT_PUBLIC_EMAIL_TEMPLATE=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Without them, the rest of the site works and the form offers my email address instead.

## Project structure

```
public/
├── conductor-worker.js        Runs the conductor's model off the main thread
└── conductor-embeddings.json  The example questions, embedded ahead of time
scripts/
└── conductor-embeddings.mjs   Regenerates the embeddings file
src/app/
├── layout.tsx            Fonts, metadata and global styles
├── page.tsx              Renders the train
├── error.tsx             A fallback with my contact details if the train fails to load
├── opengraph-image.png   The preview image shown when the site's link is shared
└── train/
    ├── ExhibitionTrain.tsx   The scroll engine, sky palettes and scenery speed
    ├── World.tsx             The landscape behind the windows
    ├── landmarks.tsx         The landmark drawn for each place on the route
    ├── Platform.tsx          The platform and departures board
    ├── Locomotive.tsx        The engine
    ├── Carriage.tsx          Carriages, window bays and the dome car's planets
    ├── Exhibit.tsx           Glass cases, placards and the details dialog
    ├── objects.tsx           The portrait, paperback and scarf
    ├── DiningCar.tsx         The contact form and its ticket
    ├── Hud.tsx               The top bar, journey bar and pause button
    ├── icons.tsx             The GitHub and LinkedIn icons
    ├── Conductor.tsx         The conductor's panel, questions and answers
    ├── conductor-data.ts     The conductor's answers, example questions and matching rules
    ├── store.ts              Shared state for the current coach, pause and open exhibit
    ├── data.ts               Every carriage, exhibit and place on the route
    └── train.css             All of the train's styles
```

The carriages and exhibits live in `data.ts`, so adding an exhibit only needs a new entry there. The conductor's answers live in `conductor-data.ts`, each with a few example questions it should match.

## Author

**Beth Ashcroft**, full stack software developer

- [bethashcroft.com](https://bethashcroft.com)
- [GitHub](https://github.com/Bethashcroft)
- [LinkedIn](https://www.linkedin.com/in/bethany-ashcroft-5b12b3180/)
