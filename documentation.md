# Project Documentation

## 1. Project Overview

This project is a hotel search application that allows users to search for hotels, view a list of hotels, and mark their favorite hotels. It's a full-stack application built with a modern tech stack, featuring a React-based frontend and a NestJS-powered backend.

The application fetches hotel data from a third-party GraphQL API and manages user-specific data, such as favorite hotels, through its own backend service.

## 2. Tech Stack

### Frontend (Client)

- **Framework:** React
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Data Fetching:** TanStack React Query
- **Language:** TypeScript

### Backend (Server)

- **Framework:** NestJS
- **Database ORM:** Prisma
- **Language:** TypeScript

### Monorepo Management

- **Package Manager:** npm (with workspaces)

## 3. Project Structure

The project is organized as a monorepo with three main packages:

- `packages/client`: The React frontend application.
- `packages/server`: The NestJS backend API.
- `packages/shared`: A place for code shared between the client and server (currently minimal).

```
SecretEscapes2/
├── packages/
│   ├── client/      # Frontend React application
│   ├── server/      # Backend NestJS API
│   └── shared/      # Shared code
├── .gitignore
├── package.json     # Root package.json for monorepo setup
...
```

---

## 4. Frontend (Client)

The client application is responsible for the user interface and all user-facing features.

### Features

- **Hotel Search:** Users can search for hotels by destination.
- **Hotel Listing:** Displays a list of hotels with images, titles, and prices.
- **Pagination:** Allows users to navigate through pages of hotel results.
- **Favourite Hotels:** Users can mark or unmark hotels as favorites. This state is persisted in the browser's local storage.
- **Optimistic UI Updates:** When a user favorites a hotel, the UI updates immediately for a better user experience, and the change is then sent to the server. If the server request fails, the UI reverts to its original state.
- **Loading & Error States:** The UI provides feedback to the user with skeleton loaders while data is being fetched and displays clear error messages if something goes wrong.

### Core Components

- **`App.tsx`**: The main component that orchestrates the entire application. It manages the overall layout and integrates the main features like search and hotel listing.

- **`SearchBar.tsx`**: A simple component that provides a search input for the user to enter a destination.

- **`HotelCard.tsx`**: A key component that displays information for a single hotel, including:
  - An image slider (`ImageSlider.tsx`).
  - Hotel title and destination.
  - Price.
  - A heart icon to toggle the hotel's favorite status.

- **`Pagination.tsx`**: Handles the pagination logic, allowing users to switch between pages of search results.

- **`SkeletonCard.tsx`**: A placeholder component that mimics the layout of a `HotelCard` to indicate that content is loading.

### State Management (`zustand`)

- **`useUserStore.ts`**: This Zustand store is the central place for managing user-related state on the client.
  - It holds the current `user` object and an array of `favourites` (hotel IDs).
  - It uses `zustand/middleware/persist` to save the user's favorites to local storage, so the state is maintained across browser sessions.
  - It provides actions like `toggleFavourite` to add or remove a hotel from the favorites list.

### Data Fetching (`@tanstack/react-query`)

- **`useHotels.ts`**: This custom hook is responsible for fetching hotel search results from the external GraphQL API.
  - It uses `useQuery` to handle the data fetching, caching, and state management (loading, error, success).
  - The query is automatically re-fetched when the search destination or pagination changes.
  - It includes a `staleTime` of 2 minutes to avoid unnecessary API calls for recent searches.

- **`useFetchFavouriteHotel.ts` & `useUpdateFavouriteHotel.ts`**: These hooks manage fetching and updating the user's favorite hotels with the backend API.
  - `useUpdateFavouriteHotel` uses `useMutation` from React Query to handle the "toggle favorite" action. This is where the optimistic update logic is implemented.

---

## 5. Backend (Server)

The backend is a simple NestJS application that currently provides an API for managing favorite hotels.

### API Endpoints

- **`GET /favourites`**
  - **Description:** Retrieves the list of favorite hotel IDs for a given user.
  - **Query Params:** `userId` (string)
  - **Example:** `GET /favourites?userId=user-123`

- **`POST /favourites/toggle`**
  - **Description:** Adds or removes a hotel from a user's favorites list.
  - **Request Body:** `{ "userId": string, "hotelId": string }`
  - **Response:** `{ "favourite": boolean }` (where `true` means it is now a favorite).

### Database (`prisma`)

- The `schema.prisma` file is configured to use **SQLite** for the database.
- However, the schema itself is currently empty. The `FavouritesService` seems to handle favorites in-memory or through a mechanism not yet connected to a persistent database model. To fully persist favorites on the server, a `Favourite` model would need to be added to the Prisma schema.

## 6. How to Run the Project

### Prerequisites

- Node.js and npm installed.

### Installation

1.  **Install root dependencies:** In the project's root directory, run:
    ```bash
    npm install
    ```
    This will install dependencies for all packages (`client`, `server`, `shared`).

### Running the Applications

You will need to run the client and server in separate terminals.

1.  **Run the Backend Server:**

    ```bash
    npm run start:dev --workspace=server
    ```

    The server will start on the port configured in NestJS (usually `3000`).

2.  **Run the Frontend Client:**
    ```bash
    npm run dev --workspace=client
    ```
    The React development server will start, and you can open the provided URL in your browser (usually `http://localhost:5173`).
