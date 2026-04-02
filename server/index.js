const express = require("express");
const path = require("path");

// TODO: Import your controllers from ./controllers/petControllers.js

const app = express();
let pathToFrontend = path.join(__dirname, "../frontend");
if (process.env.NODE_ENV === "production") {
  pathToFrontend = path.join(__dirname, "../frontend/dist");
}

/////////////////////
// Middleware
/////////////////////
const logRoutes = (req, res, next) => {
  const time = new Date().toLocaleString();
  console.log(`${req.method}: ${req.originalUrl} - ${time}`);
  next();
};

app.use(logRoutes);
app.use(express.json());
app.use(express.static(pathToFrontend));

// TODO: Create a logRoutes middleware function that logs the method and
// originalUrl of every incoming request, along with the current time.

// TODO: Add the express.json() middleware to parse JSON request bodies.

// TODO: Serve the frontend/ folder as static assets using express.static()

/////////////////////
// Endpoints
/////////////////////

// TODO: Define RESTful endpoints for managing pets.

const port = 8080;
app.listen(port, () =>
  console.log(`Server is running at http://localhost:${port}`),
);
