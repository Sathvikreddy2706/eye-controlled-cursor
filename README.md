# Eye-Cursor Site

Demo project for an eye-controlled cursor website. Designed for development and eventual deployment of a larger interactive experience.

## Overview

This repository contains a proof‑of‑concept website where a cursor can be controlled by eye gaze. The current implementation is minimal, but it's designed to grow into a full‑featured platform.

- **Frontend**: initially static HTML/CSS/JS, with plans to move to a component-based framework (React/Vue/etc.).
- **Backend**: Express.js server that serves static assets and exposes an API endpoint (`/api/gaze`) for receiving gaze coordinates or telemetry.
- **Assets**: images and media are stored in the `assets/` directory (add a `spiderman.jpg` for the background).


### Architecture

```mermaid
flowchart LR
    subgraph Client
        A[Browser UI] --> B[Cursor Component]
        B --> C[Eye-tracking script]
    end
    subgraph Server
        D[Express API] --> E[POST /api/gaze]
        E --> F[(Database)]
    end
    A -- requests --> D
    C -- gaze data --> D
    D -- responds --> A
```  

The diagram above shows the planned flow: the browser collects gaze data, sends it to the backend, which may persist or process it, then updates the UI.

## Getting Started

1. Clone the repository:
   ```bash
   git clone <your-repo-url>.git
   cd eye-cursor-site
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the server:
   ```bash
   npm start
   ```
4. Open your browser to `http://localhost:3000`.

## Development

- Frontend code lives in the project root (`index.html`, `css/`, `js/`).
- Backend logic is in `server.js`.
- Add new packages with `npm install <package> --save`.

## Next Steps

- Integrate a front-end framework (React/Vue) with proper routing.
- Add authentication and user settings.
- Store gaze data or analytics in a database.
- Enhance UI design and responsiveness.

## Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/xyz`).
3. Commit your changes (`git commit -m "Add some feature"`).
4. Push to the branch and open a pull request.

## License

MIT (or whichever license you choose).
