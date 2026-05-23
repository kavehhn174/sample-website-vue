# Sample Website Vue

Vue 3 frontend for the product showcase. Talks to the Express API in `sample-website-backend`.

## Setup

1. Start the backend (`sample-website-backend`) on port 3001.
2. Configure the API URL in `.env`:

```env
VITE_API_URL=http://localhost:3001
```

3. Install and run:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home with featured products |
| `/products` | Full catalog |
| `/products/:id` | Product detail |
| `/products/new` | Add product form |
