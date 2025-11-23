const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const app = express();
const port = 3000;

app.use(cors());
app.use(express.static("public"));

app.get("/ping", (req, res) => {
    const ip = req.query.ip;
    if (!ip) return res.send("No IP!");

    const cmd = process.platform === "win32"
        ? `ping -n 1 ${ip}`
        : `ping -c 1 ${ip}`;

    exec(cmd, (err, stdout, stderr) => {
        if (err) return res.send(stderr);
        res.send(stdout);
    });
});

app.listen(port, () => console.log(`Backend running on http://localhost:${port}`));
