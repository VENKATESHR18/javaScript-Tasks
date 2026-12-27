import path from 'path'
import fs from 'fs'
import os from 'os'

const filePath = path.join("documents", "reports", "students.csv")

const fullPath = path.resolve(filePath)
const folderName = path.dirname(filePath)
const fileName = path.basename(filePath)
const extension = path.extname(filePath)

console.log("Full Path:", fullPath)
console.log("Parent Folder:", folderName)
console.log("File Name:", fileName)
console.log("Extension:", extension)


fs.writeFile("student.txt", "Name: Arun\n", (err) => {
    console.log("File Created")

    fs.readFile("student.txt", "utf-8", (err, data) => {
        console.log(data)

        fs.appendFile("student.txt", "Course: MERN\n", (err) => {
            console.log("File Updated")

            fs.readFile("student.txt", "utf-8", (err, datas) => {
                console.log(datas)

                fs.unlink("student.txt", (err) => {
                    console.log("File Deleted")
                })
            })
        })
    })
})


const platform = os.platform()
const machineName = os.hostname()
const homeDirectory = os.homedir()

const totalRAM = (os.totalmem() / (1024 ** 3)).toFixed(2)
const freeRAM = (os.freemem() / (1024 ** 3)).toFixed(2)

console.log("Platform:", platform)
console.log("Machine Name:", machineName)
console.log("Home Directory:", homeDirectory)
console.log("Total RAM:", totalRAM, "GiB")
console.log("Free RAM:", freeRAM, "GiB")
