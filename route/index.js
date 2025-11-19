/**
 * route/index.js — modern ES module version
 */

import { Router } from "express";

const router = Router();

// Route for the root path /
router.get("/", (req, res) => {
    res.send("Hello World");
});

// Route for /about
router.get("/about", (req, res) => {
    res.send("About something");
});

export default router;
