import fs from "fs";
import path from "path";

export default function handler(req, res) {
    const keys = JSON.parse(fs.readFileSync("./keys.json"));

    const key = req.query.key;

    if (keys[key]) {
        const filePath = path.join(process.cwd(), "myscript.lua");
        res.setHeader("Content-Disposition", "attachment; filename=myscript.lua");
        res.setHeader("Content-Type", "text/plain");
        res.send(fs.readFileSync(filePath));
    } else {
        res.status(403).send("Неверный ключ");
    }
}