# Chandra Law Website

A production-ready Next.js website for Chandra Law, an NRI-focused advocate in Anantapur, Andhra Pradesh.

## Getting Started

1.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

2.  **Setup Environment Variables:**

    Copy `.env.example` to `.env.local` and update the values.

    ```bash
    cp .env.example .env.local
    ```

3.  **Generate Image Variants:**

    This project uses `sharp` to generate optimized image variants (AVIF, WebP) for static assets.

    ```bash
    npm run setup:images
    ```

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

-   `app/`: App Router pages and layouts.
-   `components/`: Reusable React components.
-   `public/assets/`: Static assets (images).
-   `scripts/`: Utility scripts (e.g., image generation).

## Deployment

This project is optimized for deployment on Vercel.

1.  Push the code to a GitHub repository.
2.  Import the project into Vercel.
3.  Set the Environment Variables in Vercel project settings.
4.  Deploy.

## PWA / Mobile

To add to Home Screen on iOS (Safari):
1.  Tap the "Share" button.
2.  Scroll down and tap "Add to Home Screen".

## License

Private.
