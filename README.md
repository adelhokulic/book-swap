# BookSwap

A platform where readers swap books with each other. Add the books you are willing to give away, browse books from other readers, and propose a swap by offering one of your own.

**Live demo:** https://book-swap-taupe.vercel.app

## Features

- **Authentication**: register and log in with email and password (Firebase Auth). A user profile with name and city is created on registration.
- **Protected pages**: logged-out users are redirected to the login page, and logged-in users are redirected away from login and register.
- **My Books**: add, edit and delete your own books (title, author, genre, condition, description).
- **Browse**: see available books from other users, filter by genre and city, and search by title (debounced).
- **Propose a swap**: on a book's page, pick one of your available books and send a request. You can't request your own book or send a duplicate request.
- **My Requests**: see received and sent requests with their status. The owner can accept or decline. Accepting marks both books as swapped and automatically declines all other pending requests for those two books (done in a single Firestore batch).

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router)
- React 19
- [React Bootstrap](https://react-bootstrap.netlify.app) and Bootstrap 5
- [React Hook Form](https://react-hook-form.com) for forms and validation
- Firebase Authentication and Cloud Firestore
- Deployed on [Vercel](https://vercel.com)

## Running locally

### 1. Clone and install

```bash
git clone https://github.com/adelhokulic/book-swap.git
cd book-swap
npm install
```

### 2. Set up Firebase

1. Create a project in the [Firebase console](https://console.firebase.google.com).
2. **Authentication** → enable the **Email/Password** sign-in method.
3. **Firestore Database** → create a database. The collections are created automatically when the app writes to them.
4. **Project settings** → add a web app and copy its config values.

### 3. Add environment variables

Create a `.env` file in the project root:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

The `.env` file is listed in `.gitignore` and should never be committed.

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

1. Import the GitHub repository into Vercel.
2. Add the same six `NEXT_PUBLIC_FIREBASE_*` variables in **Settings → Environment Variables**, then redeploy.
3. In Firebase, add the Vercel domain under **Authentication → Settings → Authorized domains**.

## Data model (Firestore)

| Collection | Document ID | Fields |
| --- | --- | --- |
| `users` | user's `uid` | `id`, `name`, `city` |
| `books` | auto | `title`, `author`, `genre`, `condition`, `description`, `owner`, `ownerEmail`, `city`, `available` |
| `requests` | auto | `bookId`, `bookTitle`, `ownerId`, `ownerEmail`, `requesterId`, `requesterEmail`, `offeredBookId`, `offeredBookTitle`, `status` (`pending` / `accepted` / `declined`), `createdAt` |

## Project structure

```
src/
├── app/
│   ├── firebase.js              # Firebase initialization
│   ├── context/authContext.js   # AuthProvider and useAuth hook
│   ├── layout.js                # AuthProvider, AuthGuard and Header
│   ├── page.js                  # Browse (home)
│   ├── user/login, user/register
│   ├── my-books/                # Current user's books
│   ├── book/add/                # Add a book
│   ├── book/[id]/               # Book details and swap proposal
│   ├── book/[id]/edit/          # Edit a book
│   └── requests/                # Received and sent swap requests
├── components/                  # AuthGuard, Header, BookForm, BookCard, BookBrowser, ProposeSwap, RequestCard, DeleteButton
├── services/                    # Firestore functions (books, users, swap requests)
├── validators/                  # Form validation rules
└── data.js                      # Genres, cities and conditions
```
