# Wolfgang Digital Awards

A simplified React recreation of the Wolfgang Digital Awards page.

## Live Website

https://wolfgang-awards.vercel.app/

## GitHub Repository

https://github.com/mwaqasshaahid/wolfgang-awards

## Features

- Awards for 2024 and 2025
- Three awards per year
- Award group filtering
- Filtering works across both years
- Responsive layout
- Hover interactions on award groups
- Static award data
- React component-based structure

## How to Run

Clone the repository:

```bash
git clone https://github.com/mwaqasshaahid/wolfgang-awards.git

Move into the project:

cd wolfgang-awards

Install dependencies:

npm install

Start the development server:

npm run dev

Open the local URL shown in the terminal, usually:

http://localhost:5173
Build for Production
npm run build
Technologies Used
React
Vite
JavaScript
CSS
Git
GitHub
Vercel
Project Structure
src/
├── components/
│   ├── AwardCard.jsx
│   ├── AwardCard.css
│   └── YearSection.jsx
├── data/
│   └── awards.js
├── App.jsx
├── App.css
└── index.css
Data

Award information is stored as static data in src/data/awards.js.

No CMS, API, database, or backend is used.

State and Filtering

The selected award group is managed with React's useState.

The awards array is filtered based on the selected group and displayed under the relevant year.

Component Structure

The page is split into reusable React components.

AwardCard displays an individual award group.

YearSection displays awards belonging to a specific year.

App handles the main page layout, filter state, and award filtering.