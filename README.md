# React CRUD Application

A React and Vite frontend for managing products through a Node.js backend API.

## Project Structure

- `src/` - React application source code.
- `public/` - static frontend assets.
- `vite.config.js` - Vite configuration, including the API proxy.

The Node.js backend is run separately. This repository expects the backend API to listen on `http://localhost:4000`.

## Requirements

- Node.js 18 or newer.
- npm.
- A running Node.js backend with a `GET /products` endpoint.
- A database configured for the backend, if the backend uses one.

## Installation

1. Clone the repository and open the project directory:

	```bash
	git clone https://github.com/Egorzhmurov/React-JS-CRUD.git
	cd React-JS-CRUD
	```

2. Install frontend dependencies:

	```bash
	npm install
	```

## Start the Backend

Start the Node.js backend in its own terminal. The backend must be available at:

```text
http://localhost:4000
```

The backend should provide these product routes:

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/products` | Return all products |
| `POST` | `/products` | Create a product |
| `PUT` | `/products/:id` | Update a product |
| `DELETE` | `/products/:id` | Delete a product |

Before starting the frontend, verify the backend directly:

```text
http://localhost:4000/products
```

The response should be a JSON array of products.

## Start the Frontend

Open a second terminal in the frontend project directory and run:

```bash
npm run dev
```

Open the URL printed by Vite, normally:

```text
http://localhost:5173
```

## Verify the Frontend-to-Backend Connection

1. Open `http://localhost:5173`.
2. Confirm that products returned by the backend appear in the product list.
3. Open the browser developer tools and check the Network tab.
4. Confirm that the frontend request is sent to:

	```text
	http://localhost:5173/api/products
	```

5. Confirm that the request returns a successful response with JSON data.
6. Add a product using **Create a Product**. Confirm that it appears in the list and is saved by the backend.
7. Edit the product. Confirm that the updated values are displayed.
8. Delete the product. Confirm that it is removed from the list and from the backend.

The Vite development proxy forwards frontend requests as follows:

```text
Frontend: http://localhost:5173/api/products
Backend:  http://localhost:4000/products
```

## Available Scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Fallback Mode

If the backend is unavailable, the frontend displays demo products and switches to local mode. Changes made in local mode are not persisted to the backend database.

## Troubleshooting

### The product list is empty or demo data is displayed

- Make sure the backend is running on port `4000`.
- Open `http://localhost:4000/products` directly and check its response.
- Check the backend terminal for database or route errors.

### The browser reports a failed Vite WebSocket connection

This is usually a development HMR warning after navigating with the browser Back or Forward buttons. Reload the page or restart the Vite server. It does not indicate a backend API failure when the product request succeeds.
