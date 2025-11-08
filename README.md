# Enacton - SpaceX Launch Data Explorer

A modern Next.js TypeScript application for exploring SpaceX launch data with advanced filtering, sorting, and pagination capabilities.

## Tech Stack
- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript for full type safety
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) with [Flowbite React](https://flowbite-react.com/) components  
- **HTTP Client:** [Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) for API requests
- **Testing:** [Jest](https://jestjs.io/) with React Testing Library
- **Icons:** React Icons library

## Prerequisites
- Node.js >= 18
- npm >= 9 (or yarn / pnpm)


## Features
- 🚀 Browse SpaceX launch data with detailed information
- 🔍 Search functionality across launch missions
- 📊 Advanced sorting options (date, mission name, success status)
- 📄 Pagination for efficient data browsing
- 📱 Responsive design with modern UI components
- ⚡ Server and client components; SSR where appropriate for optimal performance
- 🧪 Comprehensive test coverage

## Design Decisions
- **Type Safety:** Comprehensive TypeScript interfaces for all SpaceX API data models
- **Project Structure:** Modular architecture with separation of concerns:
  - `src/components/` - Reusable UI components organized by feature
  - `src/services/` - API service layer with interceptors
  - `src/types/` - TypeScript type definitions
  - `src/hooks/` - Custom React hooks for state management
  - `src/constant/` - Application constants and configuration
- **Error Handling:** Centralized error handling with user-friendly feedback
- **Performance:** Server-side data fetching with Next.js App Router

## Commands & Usage

### Install dependencies
```bash
npm install
```

### Development mode (with hot reload)
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Start production server
```bash
npm run start
```

### Linting
```bash
npm run lint
```

## Testing

### Run all tests
```bash
npm run test
```

### Run tests in watch mode
```bash
npm run test:watch
```

### Generate coverage report
```bash
npm run test:coverage
```

- Uses [Jest](https://jestjs.io/) with jsdom environment for component testing
- [React Testing Library](https://testing-library.com/) for component interaction testing
- Test files are co-located with components (`.test.tsx` files)

## Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── launch/            # Dynamic route for launch details
│   └── page.tsx           # Home page
├── components/            # Reusable UI components
│   ├── form/             # Form-related components (search, pagination, sorting)
│   ├── pageWrapper/      # Page layout components
│   └── ui/               # Base UI components (cards, headers, etc.)
├── hooks/                # Custom React hooks
├── services/             # API service layer
├── types/                # TypeScript type definitions
└── constant/             # Application constants
```

## API Integration
- Integrates with SpaceX API for real-time launch data
- Custom fetch interceptor for consistent error handling
- Supports query parameters for sorting

## Potential Improvements
- **Client-side Search & Pagination:** Currently, search and pagination are handled on the client side because the SpaceX API does not support server-side filtering or pagination.
- **No Infinite Scroll:** All launch data is fetched in a single request, so infinite scroll is not implemented.

## Rendering & SEO Enhancements
- **Incremental Static Regeneration (ISR):** Details pages use ISR for fast, up-to-date content with static performance.
- **Server-Side Rendering (SSR):** Home page fetches launch data on the server for improved initial load and user experience.
- **SEO-Friendly Sorting:** Sorting state is stored in `searchParams`, enabling shareable URLs and better SEO for sorted views.
