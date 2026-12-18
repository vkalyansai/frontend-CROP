# CropCare

CropCare is an Expo/React Native frontend with independently integrated modules for crop disease detection and future yield prediction. It never creates fallback diagnoses, fake accounts, or sample prediction history.

## Run

```bash
npm install
cp .env.example .env
# edit the API URLs for your environment
npm run typecheck
npm run lint
npm start
```

Open the QR code in Expo Go or use `npm run android` / `npm run ios`.

## Architecture

| Module | Frontend service | Status | Base URL variable |
| --- | --- | --- | --- |
| Disease detection (Rahul) | `src/services/diseaseApi.ts` | Ready for confirmed `/predict` API | `EXPO_PUBLIC_DISEASE_API_BASE_URL` |
| Yield forecasting (Praveen) | `src/services/yieldApi.ts` | Awaiting endpoint and schema | `EXPO_PUBLIC_YIELD_API_BASE_URL` |
| Authentication | `src/services/authApi.ts` | Awaiting endpoint and schema | `EXPO_PUBLIC_AUTH_API_BASE_URL` |
| Prediction history | `src/services/historyApi.ts` | Awaiting authenticated endpoint and schema | `EXPO_PUBLIC_HISTORY_API_BASE_URL` |

Shared URL/time-out/error handling belongs in `src/config/api.ts` and `src/services/apiClient.ts`; each prediction module owns its own service and types.

## Confirmed disease API contract

`POST {EXPO_PUBLIC_DISEASE_API_BASE_URL}/predict` with `multipart/form-data`:

| Field | Value |
| --- | --- |
| `crop` | `tomato`, `potato`, `rice`, `chilli`, or `wheat` |
| `file` | leaf image file |

The response must at minimum contain a disease label and numeric confidence. The app currently recognizes `disease`, `prediction`, or `predicted_disease`; `confidence`; optional `class_probabilities` or `probabilities`; and optional `symptoms`, `description`, and `suggested_next_steps`. Rahul should provide an actual `/docs` response/example so those aliases can be reduced to the exact schema.

## Backend address

The disease API must expose `POST /predict` accepting multipart fields `crop` and `file`. A physical phone cannot use `127.0.0.1`: use the backend computer's LAN address such as `http://192.168.1.20:8000`, ensure both devices are on the same network, and allow the port through the firewall. Android emulator uses `http://10.0.2.2:8000`; iOS Simulator uses `http://127.0.0.1:8000`.

The current workspace did not include a FastAPI service or OpenAPI document. `src/services/diseaseApi.ts` validates the returned payload and presents an explicit response error when required fields are absent.

## Required backend handoffs

Praveen: supply yield API OpenAPI/docs, URL, method, request fields/types, response JSON, supported crops, and error responses. The yield screen intentionally does not make a guessed request.

Auth owner: supply registration/login/logout/Google Sign-In endpoints, approved token/refresh handling, session expiry format, and the user object schema. The app does not persist passwords or tokens before this is agreed.

History owner: supply an authenticated, user-scoped history endpoint, record schema, pagination rules, and authorization requirements. The app does not display local/sample history.

For browser development, enable CORS on each backend. For production, use HTTPS, environment-specific URLs, an authentication-token storage design approved by the backend owner, rate limiting, and server-side validation.

## Checks

Run `npm run typecheck`, `npm run lint`, and `npm test`. The app requests the appropriate gallery/camera permission at use time and prevents duplicate disease submissions with a one-shot analysis screen.

## Execution

```bash
npm start                 # Expo Go on Android/iPhone
npm run android           # requires Android Studio/emulator
npm run ios               # requires macOS + Xcode simulator
npm run web               # browser development
```

Android and iOS SDK/device compatibility is provided by Expo; actual simulator runs require those simulators to be installed locally. Ten simultaneous users, backend capacity, live auth, history, yield requests, and live disease requests are **not yet verified** because their backend services/contracts were not supplied.
