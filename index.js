/**
 * index.js — modern version
 */
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import route from "./route/index.js";
import * as middleware from "./middleware/index.js";
import listRoutes from "express-list-routes";

// Needed because __dirname is not available in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = process.env.DBWEBB_PORT || 1337;
const app = express();

app.set("view engine", "ejs");

// Middleware
app.use(middleware.logIncomingToConsole);
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/manager", route);

// Start server
app.listen(port, () => {
    // Log app details to console when starting up.
    console.info(`Server is listening on port ${port}.`);
    console.info("Available routes are:");

    // Find what routes are supported
    listRoutes(app);
});