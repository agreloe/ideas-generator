# Ideas Generator - React + TypeScript

A small React application that fetches 10 random todos from  
`https://dummyjson.com/todos/random/10` and displays them as fun activity ideas.

Each time the button is clicked, a new set of ideas is generated.

## Requirements Covered

- Separate `Button` and `DataView` components
- Fetch data on button click
- Button is disabled for 2 seconds or until response is shown.
- Basic styling using CSS
- Component tests for `Button` and `DataView`

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- Vitest
- React Testing Library

## Notes

- The API returns additional fields (completed & userId) which are intentionally not displayed to keep the UI focused on the idea text.

## Setup

This project uses the Node version from `.nvmrc`.

```bash
nvm use
npm install
```

## Run the App

```bash
npm run dev
```

## Run Tests

```bash
npm run test
```

To run tests in watch mode:

```bash
npm run test:watch
```