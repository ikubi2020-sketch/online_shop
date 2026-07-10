import fsPromise from "fs/promises"
const DB = process.env.DB_BASE_PATH || "./db"

async function getFile(fileName) {
    try {
        const fileConstant = await fsPromise.readFile(`${DB}/${fileName}.json`, "utf-8")
        const data = JSON.parse(fileConstant)
        return data
    } catch (error) {
        console.log("error found", error.message)
        return []
    }
};



export default {getFile}