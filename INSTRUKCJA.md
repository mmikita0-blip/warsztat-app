# Instrukcja uruchomienia w chmurze
## Firebase (baza danych) + Netlify (hosting)

---

## KROK 1 — Utwórz projekt Firebase

1. Wejdź na **https://console.firebase.google.com**
2. Kliknij **„Dodaj projekt"** → wpisz nazwę np. `warsztat-toyota`
3. Google Analytics → możesz wyłączyć → **Utwórz projekt**
4. Poczekaj ~30 sekund aż projekt się utworzy

---

## KROK 2 — Włącz Firestore (baza danych)

1. W lewym menu kliknij **Firestore Database**
2. Kliknij **„Utwórz bazę danych"**
3. Wybierz **„Zacznij w trybie testowym"** (30 dni bez reguł — zmienisz później)
4. Wybierz lokalizację: **`europe-west3`** (Frankfurt) → Gotowe

---

## KROK 3 — Pobierz konfigurację Firebase

1. Kliknij ikonę koła zębatego → **Ustawienia projektu**
2. Przewiń do sekcji **„Twoje aplikacje"**
3. Kliknij ikonę **`</>`** (Web app)
4. Podaj nazwę np. `warsztat-web` → **Zarejestruj aplikację**
5. Skopiuj obiekt `firebaseConfig` — będzie wyglądał tak:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "warsztat-toyota.firebaseapp.com",
  projectId: "warsztat-toyota",
  storageBucket: "warsztat-toyota.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

---

## KROK 4 — Wgraj kod na GitHub

1. Załóż konto na **https://github.com** (jeśli nie masz)
2. Utwórz nowe repozytorium: **New repository** → nazwa np. `warsztat-app` → **Public** lub **Private** → Create
3. Pobierz folder `warsztat-app` z tego czatu na komputer
4. Otwórz terminal w tym folderze i wykonaj:

```bash
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/TWOJ-LOGIN/warsztat-app.git
git push -u origin main
```

> Jeśli nie masz gita: pobierz z **https://git-scm.com** i zainstaluj

---

## KROK 5 — Wdróż na Netlify

1. Wejdź na **https://netlify.com** → zaloguj się przez GitHub
2. Kliknij **„Add new site"** → **„Import an existing project"**
3. Wybierz **GitHub** → wskaż repozytorium `warsztat-app`
4. Ustawienia build:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Kliknij **„Add environment variables"** i dodaj 6 zmiennych ze swojej konfiguracji Firebase:

| Nazwa zmiennej | Wartość |
|---|---|
| `VITE_FIREBASE_API_KEY` | `AIzaSy...` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `warsztat-toyota.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | `warsztat-toyota` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `warsztat-toyota.appspot.com` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `123456789` |
| `VITE_FIREBASE_APP_ID` | `1:123456789:web:abcdef` |

6. Kliknij **„Deploy site"**
7. Po ~2 minutach aplikacja będzie dostępna pod adresem np. `https://amazing-tesla-123.netlify.app`

---

## KROK 6 — Ustaw własną domenę (opcjonalnie)

W panelu Netlify: **Domain settings** → **Add custom domain** → wpisz np. `warsztat.twojafirma.pl`

---

## KROK 7 — Zabezpiecz bazę danych (po testach)

Po sprawdzeniu że wszystko działa, wróć do Firebase Console → **Firestore** → **Reguły** i zastąp zawartość:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /orders/{document} {
      allow read, write: if true;
    }
  }
}
```

To pozwala na dostęp bez logowania (zgodnie z Twoim wyborem — aplikacja firmowa bez autentykacji).

---

## Jak aktualizować aplikację

Każda zmiana w kodzie wypchnięta na GitHub automatycznie przebuduje i wdroży nową wersję na Netlify (CI/CD):

```bash
git add .
git commit -m "opis zmiany"
git push
```

---

## Jak działa synchronizacja na żywo

- Firestore używa WebSocket — zmiany jednego pracownika pojawiają się **natychmiast** u wszystkich innych
- Zielona kropka „Na żywo" w nagłówku aplikacji potwierdza aktywne połączenie
- Dane są trwałe — nic nie ginie po odświeżeniu strony

---

## Koszty

| Usługa | Plan darmowy |
|---|---|
| Firebase Firestore | 50 000 odczytów / dzień, 20 000 zapisów / dzień |
| Netlify | 100 GB transferu / miesiąc, 300 minut build / miesiąc |

Dla warsztatu samochodowego te limity są praktycznie nieograniczone — plan darmowy w zupełności wystarczy.
