# Implementation Plan for Code Diff Prompt App

## Overview
This Next.js (TypeScript, App Router) single-page web app allows users to paste an **old** and **new** code file (usually TS/JS) and generate a plain-text prompt that describes differences and reasons in brief bullet points. The generated prompt is copied to the clipboard for users to paste into any AI tool.

## Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS for styling
- Lodash (`_`) for utilities

## Requirements
- No authentication
- Two large textareas for Old Code and New Code
- A `Generate Prompt` button that copies a plain-text prompt to clipboard
- A toast notification shows success/failure
- Responsive layout for desktop and mobile

## Prompt format
The generated prompt will be plain text (no fenced code blocks) and follow this template:

user wants you to find the difference between these two files and describe the reasons in very brief in bullet points

old code - <old code here>

new code - <new code here>


(Users can paste the copied text into any AI.)

## Pages and Routes
- `/` - Home page with brief description and link to Create Prompt
- `/create-prompt` - Main page with two textareas and Generate button

## Components
- `AppLayout` - responsive header/navigation wrapper
- `Toast` - minimal toast component for copy feedback
- `CodeTextarea` - reusable textarea for code input (supports language attributes)

## Data flow
- User pastes code into textareas
- On click `Generate Prompt`, app builds the prompt string and uses the Clipboard API to copy
- Show success or error toast

## Accessibility & Responsiveness
- Textareas labelled and keyboard-focusable
- Buttons reachable via keyboard
- Mobile-first responsive layout using Tailwind

## Files to create
- `app/layout.tsx` and `app/globals.css`
- `app/page.tsx` (Home)
- `app/create-prompt/page.tsx` (Create Prompt)
- `components/Toast.tsx`, `components/CodeTextarea.tsx`, `components/AppLayout.tsx`
- `utils/prompt.ts` (prompt builder)

## Dev tasks (order)
1. Create layout and navigation
2. Implement Create Prompt page UI
3. Implement prompt builder and copy-to-clipboard
4. Implement Toast component and wire notifications
5. Test responsiveness and fix issues

## Notes and conventions
- Prefer `_` from lodash for collections
- Imports ordered alphabetically and grouped: external → internal libs → absolute → relative
- File names should be verbose and descriptive


Created by: assistant 