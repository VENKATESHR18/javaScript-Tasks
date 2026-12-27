import express from 'express'
import dotenv from 'dotenv'
import fs from "fs";
import path from "path";
import os from "os";


dotenv.config()

const app = express()

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server runnig on https://localhost:${PORT}`)
})

fs.writeFileSync("student.txt", "Hello Student");

const data = fs.readFileSync("student.txt", "utf-8");

console.log(data);

const filePath = path.join("documents", "reports", "students.csv");

console.log(filePath);

console.log(os.platform());
console.log(os.hostname());
console.log(os.homedir());

