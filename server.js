import express from "express";
import dotenv from "dotenv";   
import { connectDB } from "./config/db.js";
import path from 'path';
import cors from "cors";

import userRoutes from "./routes/user.routes.js";
import annonceRoutes from './routes/annonce.route.js';
import planningRoutes from './routes/planning.route.js';
import routerEquipment from './routes/equipment.route.js';
import routerContact from './routes/contact.route.js';
import routerApartment from './routes/apartment.route.js';
import WacsEventRouter from "./routes/wacsEvents.route.js";
import eventTypeRouter from "./routes/eventType.route.js";
import MealRouter from "./routes/meal.route.js";
import Profilerouter from "./routes/profil.route.js";
import SkiPassRouter from "./routes/skipassOptions.route.js";
import customRouter from "./routes/custom.route.js";


dotenv.config();
const app = express();
const PORT = process.env.PORT || 10000;

const __dirname = path.resolve();

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/annonces", annonceRoutes);
app.use('/plannings', planningRoutes);
app.use('/equipment', routerEquipment);
app.use('/contact', routerContact);
app.use('/apartment', routerApartment);
app.use('/meal', MealRouter);
app.use('/wacsevents', WacsEventRouter);
app.use('/skipass', SkiPassRouter);
app.use('/profile', Profilerouter);
app.use('/eventtype', eventTypeRouter);
app.use('/custom', customRouter);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "/frontend/build")));
    app.get("*", (req, res) => {
        res.sendFile(path.resolve(__dirname, 'frontend', "dist", "index.html"))
    });
    app.use('*', express.static(path.join(__dirname, "client", "build")));
};

// Écoute sur toutes les interfaces
app.listen(PORT, '0.0.0.0', () => {
    connectDB();
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});

//app.listen(PORT, () => {
//    connectDB();
//    console.log(`serveur hébergé sur http://localhost:${PORT}`)
//});