# BookSwap – Book Exchange Platform

A platform where readers swap books with each other, built with the Next.js App Router and Firebase. Users add the books they are willing to give away, browse books from other readers by genre and city, and propose a swap by offering one of their own books. The owner can accept or decline the request, and an accepted swap marks both books as swapped.

**Live demo:** [book-swap-taupe.vercel.app](https://book-swap-taupe.vercel.app)

**Demo account** (no need to register):

| Email | Password |
| --- | --- |
| `user@user.com` | `user123` |

The same login details are shown on the login page.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-7-EC5990?logo=reacthookform&logoColor=white)
![React Bootstrap](https://img.shields.io/badge/React_Bootstrap-2-7952B3?logo=bootstrap&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_%26_Firestore-FFCA28?logo=firebase&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

Built as the final project of the ITMentorstva frontend mentorship program. It is one of the projects in my portfolio: [adelhokulic/cv-portfolio](https://github.com/adelhokulic/cv-portfolio).

---

## Features

**Login and registration**
- Registration and login with email and password through Firebase Authentication (`/user/register`, `/user/login`)
- On registration, a user profile with name and city is saved in the `users` collection, with the user's `uid` as the document ID (`setDoc`)
- Clear error messages for each Firebase error code (email already in use, wrong credentials, too many attempts, network error …)
- The logged-in user is shared through React Context (`AuthProvider` with a `useAuth` hook and `onAuthStateChanged`)
- `AuthGuard` sends logged-out users to the login page, and logged-in users away from login and register
- Header with links, the user's email and a logout button

**My books (CRUD in Cloud Firestore)**
- **Create** – a form with title, author, genre, condition and description (`/book/add`). The owner, their email and city are added automatically
- **Read** – "My Books" lists only the current user's books, with an Available / Swapped badge
- **Update** – an edit page with the form filled with the current data (`/book/[id]/edit`). Only the owner can edit a book, and only the form fields are saved with `updateDoc`
- **Delete** – a delete button with a confirmation dialog (`deleteDoc`)
- Loading, error and empty states on every list

**Browse books**
- The home page shows available books from other users
- Filters by genre and city, and a search by title
- The search uses a debounce with `setTimeout`, so the list is filtered only after the user stops typing
- The visible list is a derived value calculated from the filters on every render, not stored in state
- "Clear filters" button and a result counter

**Propose a swap**
- The book page (`/book/[id]`) shows the details, and a panel where the user picks one of their available books and sends a swap request
- The panel shows the right state for each case: your own book (with Edit and Delete), a book that is already swapped, loading, a request already sent, or no books to offer (with a link to add one)
- You can't request your own book, and you can't send a second request while one is still pending

**My requests**
- Received and sent requests on one page (`/requests`), sorted with the newest first. Each card shows who it's from or to, what you give and what you get, the status and the date
- The owner can **accept** or **decline** a pending request
- Accepting a request in one Firestore **batch** (`writeBatch`):
  - the request becomes `accepted`
  - both books are marked as not available
  - all other pending requests for either of the two books are declined
- Either every change is saved or none is, so the data can never end up half updated

**Chat**
- After a swap is accepted, a **Messages** button opens a chat between the two users (`/requests/[id]`), so they can agree where and when to meet
- Messages are stored in a `messages` subcollection inside the request, so every chat stays together
- New messages appear right away for both users, without a page refresh, using Firestore's `onSnapshot`. The listener is removed in the `useEffect` cleanup when the user leaves the page
- Your own messages are shown on the right and the other person's on the left, oldest first, with the time
- Only the two people in the swap can read the chat, and they can only write after the swap is accepted

**Ratings**
- After an accepted swap, each user can rate the other person once, from 1 to 5 stars, in the chat
- The rating document ID is built from the request and the rater (`requestId_raterId`) and saved with `setDoc`, so the same person can't rate the same swap twice
- The book page shows the owner's average rating and the number of ratings, calculated with `reduce` (for example `★ 4.5 (2 ratings)`), or "No ratings yet"

**Firestore security rules**
- The rules in [`firestore.rules`](firestore.rules) protect the data on the database side, not only in the UI
- Books can be read by anyone, because the home and book pages load them in server components. Only the owner can edit or delete a book, and the owner can't be changed
- Users can only create or change their own profile
- A request can only be sent in your own name, never for your own book, and always as `pending`
- Only the owner can accept or decline a request, and only while it is `pending`. Only the `status` field can change
- Other users may only mark a book as swapped or decline a request when it is part of an accepted swap. The rule uses `getAfter` to check that the book is unavailable after the batch
- Only the two people in a swap can read its messages, and they can only write in their own name after the swap is accepted. The rule reads the parent request with `get`
- Ratings can be read by anyone (the book page is a server component). A rating can only be created by a person in an accepted swap, in their own name, with 1 to 5 stars and the expected document ID
- Nobody can delete requests or profiles, or change and delete messages and ratings

**Forms and validation**
- All forms use React Hook Form with `mode: "onBlur"`, so errors appear when a field loses focus
- Text values are trimmed with `setValueAs`, and shared rules live in `src/validators`
- Errors are shown under each input with React Bootstrap (`isInvalid` and `Form.Control.Feedback`)
- Submit buttons are disabled while the form is sending (`isSubmitting`)

**Design**
- Layout and components built with React Bootstrap (`Container`, `Row`, `Col`, `Card`, `Form`, `Navbar`, `Badge`, `Alert`, `Spinner`)
- Warm color palette with an orange accent, rounded cards and fade-in animations
- Responsive grid with 1, 2 or 3 columns, mobile first, with a collapsible navbar on smaller screens
- Dark theme that follows the system setting
- Animations are turned off for users who enable "Reduce motion"

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, server and client components) |
| UI | React 19, React Bootstrap 2, Bootstrap 5 |
| Forms | React Hook Form 7 |
| Authentication | Firebase Authentication (email and password) |
| Database | Cloud Firestore |
| Deployment | Vercel |

## Data model

| Collection | Document ID | Fields |
| --- | --- | --- |
| `users` | user's `uid` | `id`, `name`, `city` |
| `books` | auto | `title`, `author`, `genre`, `condition`, `description`, `owner`, `ownerEmail`, `city`, `available` |
| `requests` | auto | `bookId`, `bookTitle`, `ownerId`, `ownerEmail`, `requesterId`, `requesterEmail`, `offeredBookId`, `offeredBookTitle`, `status` (`pending` / `accepted` / `declined`), `createdAt` |
| `requests/{id}/messages` | auto | `text`, `senderId`, `senderEmail`, `createdAt` |
| `ratings` | `requestId_raterId` | `requestId`, `raterId`, `ratedUserId`, `stars`, `createdAt` |

## Getting started

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/adelhokulic/book-swap.git
   cd book-swap
   npm install
   ```

2. Create a `.env` file in the project root with your Firebase config (see below):

   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
   NEXT_PUBLIC_FIREBASE_APP_ID=
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) and register an account. The demo account above exists only in my Firebase project, so with your own project you need to register.

To try a swap, register a second account in a private (incognito) window, add a book there too, and propose a swap between the two accounts.

### Setting up Firebase

1. Create a project in the [Firebase console](https://console.firebase.google.com) and add a web app
2. Turn on **Authentication → Email/Password**
3. Create a **Firestore Database**. The `users`, `books` and `requests` collections are created automatically when the app saves the first document. Copy the contents of `firestore.rules` into **Firestore → Rules** and publish them
4. Copy the config values of your web app into `.env`

The `.env` file is listed in `.gitignore`, so the keys are never pushed to GitHub.

## Deployment

The app is deployed on Vercel:

1. Import the GitHub repository into Vercel
2. Add the six `NEXT_PUBLIC_FIREBASE_*` variables in **Settings → Environment Variables**, then redeploy
3. Add the Vercel domain in Firebase under **Authentication → Settings → Authorized domains**

Every `git push` to `main` starts a new deployment automatically.

## Project structure

```
src/
├── app/
│   ├── context/authContext.js        logged-in user (AuthProvider, useAuth)
│   ├── book/[id]/page.js             book details with the swap panel
│   ├── book/[id]/edit/page.js        edit book page
│   ├── book/add/page.js              add book page
│   ├── my-books/page.js              current user's books
│   ├── requests/page.js              received and sent requests, accept and decline
│   ├── requests/[id]/page.js         chat for an accepted swap
│   ├── user/login/page.js            login
│   ├── user/register/page.js         registration with name and city
│   ├── firebase.js                   Firebase setup (auth and database)
│   ├── layout.js                     Bootstrap, AuthProvider, AuthGuard and header
│   └── page.js                       home page, loads available books on the server
├── components/                       AuthGuard, BookBrowser, BookCard, BookForm, Chat,
│                                     DeleteButton, Header, ProposeSwap, RequestCard
├── services/                         Firestore functions for books, users
│                                     and swap requests
├── validators/                       shared form validation rules
└── data.js                           genres, cities and book conditions
firestore.rules                       Firestore security rules
```

## What I learned

- Planning a Firestore data model with three related collections, and saving copies of titles and emails in a request so the requests page doesn't need extra reads
- Creating a document with my own ID (`setDoc` with the user's `uid`) instead of an automatic one
- Updating several documents at once with `writeBatch`, so related changes succeed or fail together
- Splitting a page into a server component that loads data and client components that need the logged-in user, state or `onClick`
- Showing a different UI for each state of a component (loading, own book, already requested, no books, form) with early returns, while keeping all hooks above them
- Finding a race condition: the auth guard redirected right after sign-up and interrupted saving the user profile
- Filtering and searching data with derived values and a debounced search term
- Writing Firestore security rules: `resource.data` (before) vs `request.resource.data` (after), allowing only certain fields to change, and why rules are not filters
- Listening to live data with `onSnapshot` and a subcollection, and stopping the listener in the `useEffect` cleanup
- Deploying a Next.js app with environment variables on Vercel, and reading a failed build log to find a missing variable

## Possible improvements

- Read only the current user's requests with a Firestore `query` and `where`, so the rules can limit reading requests to the two people in a swap
- Check in the rules that `ratedUserId` is the other person in the swap
- Book cover images with Firebase Storage
- Scroll the chat to the newest message automatically
- Tests for the services and the main flows
- Migration to TypeScript

## Author

**Adel Hokulić**
GitHub: [@adelhokulic](https://github.com/adelhokulic)
