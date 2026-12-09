
const express = require("express");
require("dotenv").config();

const todoRouter = require("./routes/todoRouter");
const egRouter = require("./routes/egRouter");
const cors = require("cors");
const helmet = require("helmet");
const errorMiddleware = require("./middleware/errorMiddleware.js");
const userRouter = require("./routes/userRouter.js");
const fileRouter = require("./routes/fileRouter.js");
const cookieParser = require("cookie-parser");
const aiRouter = require("./routes/aiRouter.js");

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(cookieParser());
app.use(helmet());
app.use(express.json());

app.use("/files", fileRouter);
app.use("/ai", aiRouter);
app.use("/", egRouter);
app.use("/todo", todoRouter);
app.use("/user", userRouter);

app.use(errorMiddleware);

module.exports = app;
