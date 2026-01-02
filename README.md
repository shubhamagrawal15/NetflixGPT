# NETFLIX GPT

🎬 Netflix GPT

Netflix GPT is a Netflix-inspired web application built using React (Vite) that combines real-time movie data from TMDB with AI-powered movie recommendations using OpenAI GPT. The app delivers a modern, responsive UI with authentication, personalized browsing, and intelligent search capabilities.

🚀 Tech Stack

Frontend: React (Vite)

Styling: Tailwind CSS

State Management: Redux Toolkit

Routing: React Router DOM

Authentication: Firebase Authentication

APIs:

TMDB (Movies & Trailers)

OpenAI GPT (Movie Recommendations)

Deployment: Firebase Hosting

📌 Key Features
🔐 Authentication

Sign In / Sign Up forms with validation

Firebase authentication (Email & Password)

Profile updates with display name

Secure sign-out functionality

Auth state management using Redux

Automatic redirect based on authentication status

🎥 Browse Page (Post Authentication)

Netflix-style responsive UI

Header with user profile and sign-out

Main movie section with:

Auto-playing muted trailer

Movie title and description

Secondary sections featuring:

Now Playing Movies

Popular Movies

Top Rated Movies

Upcoming Movies

Horizontal scrollable movie rows

Reusable MovieList and MovieCard components

🤖 GPT-Powered Movie Search

Dedicated GPT Search page

Multi-language support

OpenAI-powered movie recommendations

Intelligent movie suggestions based on user input

TMDB integration to fetch detailed movie data

Reuse of existing movie components for GPT results

Memoization for performance optimization

Clean-up of GPT results on component unmount

🛠️ Architecture & Best Practices

Modular folder structure

Custom hooks for API calls:

useNowPlayingMovies

usePopularMovies

useTopRatedMovies

useUpcomingMovies

useTrailerVideo

Redux slices for:

User state

Movies data

GPT search data

Environment variables handled via .env

.env securely ignored in Git

Optimized API calls and state updates

🌐 Deployment

Firebase Hosting

Production-ready build using npm run build

Secure environment variable handling

Fully responsive across devices

✨ Highlights

Netflix-like UI & UX

AI-enhanced movie discovery

Clean separation of concerns

Scalable and maintainable codebase

Real-world production patterns

- Vite App
- Npm
- TailwindCss
- Routing is done using npm i -D react-router-dom
- Build Header
- Login Form
- Sign Up Form
- Form validation
- UseRef Hook
- Firebase Setup
  - npm install -g firebase tools
  - firebase login
  - firebase init
  - further steps
  - npm build
  - firebase deploy
- Create SignUp user account in firebase
- Setting up the redux store usign redux toolkit.....npm i -D @reduxjs/toolkit and npm i react-redux
- created Redux Store with userSlice
- Dispatch user to the Store
- Implemented Signout
- Update Profile API
- BugFix: Sign up user displayName
- BugFix:Redirect user from the header inside onAuthStateChange
- Unsubscribed to the onAuthStateChanged callback
- Register for tmdb website and get access token
- Get Data from tmdb now playing movies list API
- Custom Hooks for nowPlayingMovies
- Update store with movies data
- Create a movie Slice
- Planning for main conatiner and secondary container
- fetched data for trailer video
- Update store with trailer video data
- Embedded the youtube video and make it autoplay and mute
- added tailwind class to make it look similar to the netflix
- Build the secondary Component
- Build Movie List
- Build Movie Card
- Image CDN from TMDB
- Made the browse page look similar to the netflix
- UsePopularMovies,TopRatedMovies and UpcomingMovies Custom Hook
- GPT search Feature
- GPT Search Page
- GPT Search Bar
- Multi Language Feature
- GPt Search open AI Api key
- GPT Search API call
- Fetched GPT movie suggestions from tmdb website
- Created GPT Slice added data over ther
- Reused MovieList Component to make movie suggestion Container
- Memoization
- Adding .env file
- Adding .env file to gitIgnore
- made site responsive

# Features

- Login/SignUp Form

  - Sign In / Sign Up form
  - redirect to Browse Page

- Browse (after authentication)
  - Header
  - Main Movie
    - Trailer in BackGround
    - Title And Description
    - Movie Suggestions - Movie List
