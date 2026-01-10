# Falif Portofolio

## About This Repository

This repository contains the source code for **Falif Portofolio**, a personal portfolio website designed with a distinct **Neobrutalism** aesthetic. It showcases my professional journey, projects, achievements, and experiences as an AI & Software Engineer.

The design focuses on high contrast, bold typography, and raw layouts to create a unique and memorable user experience.

## Tech Stack

This project is built using modern web technologies:

-   **Frontend Framework**: [React](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Routing**: [React Router DOM](https://reactrouter.com/)
-   **Icons**: [Bootstrap Icons](https://icons.getbootstrap.com/)
-   **Font**: Geist Mono (via Google Fonts)

## How to Clone and Run

Follow these steps to get a local copy of the project up and running:

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/my-neobrutalism-portfolio.git
    cd my-neobrutalism-portfolio
    ```

2.  **Install dependencies**
    Make sure you have [Node.js](https://nodejs.org/) installed.
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Visit `http://localhost:5173` (or the URL shown in your terminal) to view the application.

## How To Deploy

This project can be easily deployed to static hosting platforms like Vercel, Netlify, or GitHub Pages.

### Building for Production

To create a production-ready build:

```bash
npm run build
```

This will generate a `dist` folder containing the compiled assets.

### Deploying to Vercel (Recommended)

1.  Push your code to a GitHub repository.
2.  Go to [Vercel](https://vercel.com/) and sign up/log in.
3.  Click **Add New Project** and select your repository.
4.  Vercel will automatically detect the Vite settings.
5.  Click **Deploy**.

### Deploying to Netlify

1.  Push your code to a GitHub repository.
2.  Go to [Netlify](https://www.netlify.com/) and sign in.
3.  Click **Add new site** > **Import an existing project**.
4.  Select your repository.
5.  **Build command**: `npm run build`
6.  **Publish directory**: `dist`
7.  Click **Deploy site**.
