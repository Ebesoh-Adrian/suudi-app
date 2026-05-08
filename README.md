# Suudi — Audio-First GBV Prevention App

**Display name on device:** Community Guide  
**Platform:** Android (Google Play Store)  
**Tech:** React Native · Expo SDK 52 · expo-router v3 · NativeWind · Zustand

---

## ⚡ Quick Start

```bash
npm install
npx expo run:android
```

> Do NOT use `npx expo start` — breaks expo-secure-store and expo-notifications.

---

## 📁 Structure

```
app/              → expo-router screens
src/
  components/     → UI, audio, emergency, layout, quiz, settings
  store/          → Zustand stores (language, progress, settings, emergency)
  hooks/          → useAudioPlayer, useHoldPress, useQuickExit, ...
  utils/          → secureStorage, audioMap, smsHelper, callHelper, flagSecure
  constants/      → colors, spacing, typography, routes, languages
  types/          → TypeScript interfaces
  i18n/           → en, ff (Fulfulde), pc (Pidgin English)
config/
  contacts.json   → Fill in before building (NGO admin)
  modules.json    → 6 audio modules config
  affirmations.json → 10 affirmation clips
assets/
  audio/          → 153+ MP3 files (en / ff / pc)
  icons/          → App icon + decoy icon
```

---

## 🛡 Safety Features

- **Quick Exit** → Taps to decoy "Farming Tips" screen instantly
- **Back button trap** → Cannot return from decoy to app
- **App disguise** → Shows as "Community Guide" on home screen
- **FLAG_SECURE** → Blocks screenshots on Android
- **SMS alert** → Press-and-hold 3s sends neutral message to all trusted contacts
- **Offline-first** → Zero internet required after install

---

## 🔊 Audio Files

Place MP3 files in `assets/audio/{lang}/{category}/`

**Naming convention:**
- Modules: `m1_story.mp3`, `m1_message.mp3`
- Quiz: `q1_1.mp3`, `q1_2.mp3`, `q1_3.mp3`
- Affirmations: `a1.mp3` → `a10.mp3`
- UI: `lang_preview.mp3`, `welcome.mp3`
- Feedback: `feedback_correct.mp3`, `feedback_wrong.mp3`

**Specs:** MP3 · 128kbps · Mono · -14 LUFS · Max 5MB per file

---

## 📋 Before You Build

1. Fill in `config/contacts.json` with real phone numbers
2. Get all audio files from NGO and place in `assets/audio/`
3. Add app icon to `assets/icons/icon.png`
4. Update `EAS_PROJECT_ID` in `app.config.ts`
5. Run `npx expo run:android` for local test
6. Run `eas build --platform android --profile production` for Play Store

---

## 🌍 Languages

| Code | Language        | Status |
|------|----------------|--------|
| `ff` | Fulfulde        | Needs community language review |
| `pc` | Pidgin English  | Ready |
| `en` | English         | Ready |

---

## ⚠️ No Backend

This app is 100% offline. No server, no database, no API keys. All data is bundled at build time.
