# CV Maker

An app for making a resume or CV and saving it as a PDF. It runs on Android, iOS and the web, works offline, and needs no account or server. Built with Expo SDK 57, React Native 0.86 and Expo Router.

- Twenty-nine templates, five accent colours, resume and CV modes, optional photo from the gallery or camera.
- A live preview that is the same HTML the PDF is printed from.
- Drafts save on the device about a second after each edit.
- Phones share the PDF through the system share sheet. The web opens the browser print window, where you choose "Save as PDF".

## Run

You need a current LTS release of Node.js.

```sh
npm install
npm run web        # in the browser
npm run android    # needs the Android SDK
npm run ios        # needs macOS and Xcode
```

`npm run android` and `npm run ios` generate the native folders, which are not committed. To create them without building, run `npx expo prebuild`.

## Check

```sh
npm run typecheck
npm run lint
npm test               # unit tests: data model, templates, sharing
npm run test:browser   # builds the web app and runs the full flow; needs Google Chrome
```

The browser test writes screenshots to `test-results/`.

## Build

- Web: `npm run build:web` writes a static site to `dist/`.
- Android: run `npx expo prebuild -p android`, then build with Gradle in `android/`. Set up your own signing key for a release.
- iOS: run `npx expo prebuild -p ios`, then build with Xcode.

## Where things are

| Path | What it holds |
|---|---|
| `src/app/` | Screens: `index` (list), `style` (look), `builder` (form), `preview` (download and share) |
| `src/cv/model.ts` | CV types, defaults, reading saved data |
| `src/cv/templates/` | Templates, accents, sample content and the paginator |
| `src/cv/storage.ts`, `private-storage*.ts` | Saving and encryption |
| `src/cv/export*.ts`, `share-file.ts` | PDF, sharing and file clean-up |
| `src/components/`, `src/theme/` | Shared controls, icons, colours and fonts |

Files ending in `.web.ts` or `.web.tsx` replace the file of the same name on the web.

## Where data is stored

Everything stays on the device. CVs and photos are in AsyncStorage (local storage in a browser), encrypted with AES-GCM. On phones the key is in the system key store through Expo SecureStore. In a browser it is a key that cannot be exported, kept in IndexedDB. Removing the app or clearing site data deletes the CVs, and there is no backup.

A shared PDF stays in the app's cache, so the receiving app has time to read it. It is removed at the next share or app start.

## Add a template

1. Write a layout function in `src/cv/templates/layouts.ts`. It takes the CV, photo and accent, and returns CSS, page shells and content blocks. Each shell needs a `.main` slot and can have a `.side` slot; blocks that do not fit move to a new page. Use the CSS variables `--fill`, `--on`, `--head`, `--soft` and `--deep` for accent colours, and the helpers in `base.ts`, which escape what the user typed.
2. Add an id to `TemplateId` and `TEMPLATE_IDS` in `src/cv/model.ts`.
3. Add the template to `TEMPLATES` in `src/cv/templates/index.ts`. Set `photoSlot` if it is designed around a photo, and `ats` if it has one column that reads from top to bottom.
4. Update the template lists in `tests/templates.test.ts` and run `npm test`.

Use your own designs. Do not copy a template you do not have the rights to.
