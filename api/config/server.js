import express from "express";
const app = express();
import usersRoutes from '../routes/usersRoutes.js';
app.use(usersRoutes);

// Middleware to formatar o body json
app.use(express.json());
app.use(express.urlencoded({extended: true }));

export default app;