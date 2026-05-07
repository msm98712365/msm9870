# Firebase Authentication Setup

To enable authentication for Project Michael:

1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Select your project.
3. Go to **Build > Authentication**.
4. Click **Get Started**.
5. Enable **Email/Password** provider.
6. (Optional) Enable **Google** or **Phone** authentication if needed later.

## Initialization Code (Shared)

```javascript
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```
