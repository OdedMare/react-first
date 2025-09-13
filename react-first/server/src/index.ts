import express from "express";

const app = express();
app.listen(4000, () => console.log("Server running on http://localhost:4000"));

app.get("/api/hello", (req, res) => {
    res.json({ message: "from server" });
});
