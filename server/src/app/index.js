// Kirill Pushkin and Yonatan Yuryev
const express = require("../lib/server/index");
const pool = require("../db/index");
const app = express();

// Middlewares
// Middleware for JSON processing if required
app.use(express.json());

// Health Check using simple query to DB
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true });
  } catch (err) {
    console.log(`ERROR connecting to db ${err.code} ${err.message}`);
    res.status(503).json({ ok: false });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Server is running on PORT ${process.env.PORT}`),
);
