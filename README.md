# Smart Bookmark App

A simple full-stack bookmark manager built with Next.js App Router and Supabase.

## Features
- Google OAuth Login
- Add & Delete Bookmarks
- Private bookmarks per user
- Realtime updates across tabs
- Responsive UI with Tailwind CSS

## Tech Stack
- Next.js (App Router)
- Supabase Auth
- Supabase Database
- Supabase Realtime
- Tailwind CSS

## How It Works
- Users log in using Google OAuth.
- Each bookmark is saved with the logged-in user's ID.
- Row Level Security ensures users only access their own bookmarks.
- Supabase Realtime listens to database changes and updates UI instantly.

## Challenges Faced
- Configuring Google OAuth with Supabase  
- Handling authentication callbacks in Next.js App Router  
- Enabling Row Level Security policies  
- Setting up Supabase Realtime

## How I Solved Them
- Used Supabase documentation for OAuth setup  
- Used Supabase SSR client for authentication  
- Added RLS policies in SQL editor  
- Enabled realtime using publication SQL

## Live Demo
https://smart-bookmark-86c7136fu-pavitra2016s-projects.vercel.app


## GitHub Repo
https://github.com/pavitra2016/smart-bookmark-app