# Figma Tare Project

This project is a Next.js application built to showcase a team library section based on a Figma design.

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

Build the production version:

```bash
npm run build
```

### Start

Start the production server:

```bash
npm start
```

## Project Structure

```
figma-tare/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── TeamLibrarySection.tsx
│   │   │   └── TeamLibrarySection.test.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── pages/
├── public/
│   └── image/
├── .figma/
├── tests/
├── .babelrc
├── .eslintrc.js
├── .gitignore
├── .prettierrc.js
├── .stylelintrc.js
├── commitlint.config.js
├── jest.config.js
├── jest.setup.js
├── next.config.mjs
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Scripts

- `dev`: Start development server
- `build`: Build production version
- `start`: Start production server
- `lint`: Run ESLint
- `lint:style`: Run Stylelint
- `format`: Run Prettier to format code
- `spellcheck`: Run spell checker
- `test`: Run Jest tests
- `e2e`: Run Playwright end-to-end tests

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Jest
- Playwright
- ESLint
- Prettier
- Stylelint
- Commitlint
- Spellchecker

## License

This project is for demonstration purposes only.
