# Zid

A website for the street art community of Bosnia and Herzegovina, in Bosnian and English.

Live site: https://zid.onrender.com

## The problem
Street artists have few clear places where they are allowed to paint, people who own walls have no simple way to offer them, and artworks can disappear before others see them.

## Our solution
- A board where members offer walls for legal painting, also shown on the map
- A map and gallery of artworks, linked to each other
- Community events
- Rules for respectful painting on every page
- Accounts with a sprayed tag as the profile picture

## Technologies
- Front end: React (Vite), Tailwind CSS, React Router, Leaflet with OpenStreetMap
- Back end: Node.js, Express
- Database: PostgreSQL on Neon
- Accounts: bcryptjs (password hashing), JSON Web Tokens
- Hosting: Render

## How it works
The React app sends requests to the Express API, which reads and writes the PostgreSQL database. Logged-in users send a token with requests that add or change their content. Photos are resized in the browser before they are saved.

## Running it
1. Run `npm install` in `server` and in `client`.
2. Create `server/.env` with `DATABASE_URL` and `JWT_SECRET`.
3. For a new database, run `server/schema.sql`.
4. Run `npm run dev` in `server` and, in a second terminal, in `client`.
5. Open http://localhost:5173

## Team
- **Amar Mulaosmanović:** project setup, database connection, map, adding artworks and photos, gallery, home page, navigation, languages, design
- **Amar Leka:** registration and login, protected routes, spray tag, deployment
- **Affan Arapović:** events, walls offered by members, walls on the map, documentation

## Use of AI
We used Claude (an AI assistant) to plan the project, split the workload and explain the steps. We added the code to the project, adjusted the design and tested it.

## Credits
Map data © OpenStreetMap contributors.

The visual assets were generated with ChatGPT.
