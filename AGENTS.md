# ZyGENE Developer & Agent Guidelines

## Architecture & Technology Stack
- **Framework**: React Native with Expo SDK 58 and Expo Router v58
- **Language**: JavaScript / JSX only (No TypeScript or TSX)
- **Directory Structure**:
  - `src/app/`: Expo Router file-based routing (`(auth)`, `(farmer)`, `(breeder)`)
  - `src/components/`: Modular UI, common, farmer, and breeder components
  - `src/constants/`: Palette (`colors.js`), design tokens (`theme.js`), runtime `config.js`, `lifecycle.js`
  - `src/hooks/`: Custom React hooks (`useTheme.js`, `useAuth.js`, `useNetwork.js`)
  - `src/services/`: API client, offline SQLite storage, background sync, biometrics, files
  - `src/utils/`: Helper utilities (`dateUtils.js`, `validation.js`, `formatters.js`)
  - `src/styles/`: Global StyleSheet definitions
- **Styling**: `StyleSheet.create()` and NativeWind utility classes where applicable.

## Principles
1. Never compromise offline sync or SQLite local caching.
2. Keep all date pickers native (`AppDatePicker`) with formatted `YYYY-MM-DD` strings.
3. Keep user interface in light style with high contrast text colors (`#1C2526` / `#0F172A`).
4. Keep the backend in `backend/` separate and intact.
