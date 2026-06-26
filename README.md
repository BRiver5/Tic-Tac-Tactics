# Tic-Tac-Tactics

Classic tic-tac-toe for Android — play vs CPU (Easy / Medium / Hard) or with a friend on the same device.

## Project structure

- `mobile/` — Expo / React Native app
- `backend/` — FastAPI API for anonymous match stats
- `release/` — local release builds (AAB, store listing notes); not committed to git

## Quick start

### Mobile (Expo Go)

```bash
cd mobile
npm install
npx expo start
```

### Backend

```bash
cd backend
.\run.bat
```

## Android release

See `release/info.txt` for Google Play listing text. Build AAB from `mobile/android` with your release keystore (see project signing notes).
