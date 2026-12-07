import express from "express";
import { authRouter } from "./routes/authRoutes.js";
import { userRouter } from "./routes/userRoutes.js";
import { cartlineRouter } from "./routes/cartlineRoutes.js";
import { genrePosterRelRouter } from "./routes/genrePosterRelRoutes.js";
import { genreRouter } from "./routes/genreRoutes.js";
import { userRatingsRouter } from "./routes/userRatingRoutes.js";
import { posterRouter } from "./routes/posterRoutes.js";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/genres", genreRouter);
app.use("/api/posters", posterRouter);
app.use("/api/cartlines", cartlineRouter);
app.use("/api/user-ratings", userRatingsRouter);
app.use("/api/genre-poster-relations", genrePosterRelRouter);

app.listen(port, () => {
  console.log(`Wallywood API hosting on http://localhost:${port}`);
});
