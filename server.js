require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { testConnection } = require("./src/config/database");

const { apiRateLimiter } = require("./src/middlewares/rateLimiter");
const responseFormat = require("./src/middlewares/responseFormat");
const notFoundHandler = require("./src/middlewares/notFoundHandler");
const exceptionHandler = require("./src/middlewares/exceptionHandler");
const appRoute = require("./src/routes");

const app = express();
const PORT = process.env.PORT;

const corsOptions = {
    origin: ["http://localhost:5173", "https://willvn2021.github.io"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(responseFormat);

//Middleware rate limiting
app.use(apiRateLimiter);

app.use(appRoute);

//Test
app.get("/test-success", (req, res) => {
    res.success({ message: "Hello world !" });
});
app.get("/test-error", (req, res) => {
    throw new Error("Test exception");
});
//Api test Rate limit
app.get("/test-rate-limit", (req, res) => {
    res.success({ message: "Request successful", timestamp: Date.now() });
});

app.use("/api", appRoute);

//Middleware xử lý 404
app.use(notFoundHandler);
// Middleware xử lý exception
app.use(exceptionHandler);

app.listen(PORT, async () => {
    console.log(`App run localhost:${PORT}`);
    await testConnection();
});
