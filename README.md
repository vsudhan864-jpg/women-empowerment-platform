# Women Safety & Rural Employment Agency

A responsive Tamil Nadu-focused website prototype built with HTML, CSS and JavaScript.

## Features included
- Intro page using a Tamil Nadu rural women empowerment image
- Login and account creation UI
- Demo authentication using browser localStorage
- Optional Firebase Authentication and Firestore setup
- Six-language selector (English, Tamil, Hindi, Telugu, Kannada, Malayalam); English and Tamil interface translations are included in this starter
- Desktop horizontal navigation and mobile bottom navigation
- Women Safety dashboard, SOS demo alert, GPS location retrieval, emergency contacts and alert history
- Rural job listings, search filters, job applications, skill training and a simple women marketplace
- User profile and a basic admin page

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Run it with the VS Code Live Server extension, or any local static web server.
4. Open `index.html` through the local server.

ES modules and Firebase imports generally do not work reliably when opening the file directly with `file://`.

## Firebase setup (optional)
1. Create a Firebase project at https://console.firebase.google.com/
2. Register a Web App and copy its configuration.
3. Replace the placeholder values in `js/firebase.js`.
4. Enable Email/Password in Authentication.
5. Create a Firestore database.
6. Enable Storage if you later add photo/evidence uploads.
7. Add suitable Firestore and Storage security rules before publishing.

Without Firebase settings, the website uses browser localStorage demo mode. Demo accounts and data exist only in that browser and are not shared between devices.

## Important safety limitation
The SOS feature requests browser GPS permission and saves a demo alert locally. It does NOT automatically contact police, a government control room, or trusted contacts. The screen offers a direct call link to India's emergency number 112 and WhatsApp links to contacts. Do not represent this prototype as an official emergency-response service. Real alert delivery requires a secure backend, verified provider integrations, consent, testing and official approvals.

## Before public launch
- Implement secure role-based authorization (do not rely on front-end role checks).
- Add Firestore security rules and server-side validation.
- Add verified employer and job moderation workflows.
- Add consent, privacy policy, retention and deletion controls.
- Integrate a reliable SMS/push/call provider for emergency notifications.
- Add official police/control-room integration only with written authorization.
- Complete accessibility, mobile, security and abuse testing.
