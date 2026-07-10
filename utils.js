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


async function trueInStock (){
        const products = await getFile("products")
        console.log(products);
        const existingProducts = products.filter(product => product.stock >= 0)
        return existingProducts
}


async function falseInStock (){
        const products = await getFile("products")
        const nonExistingProducts = products.filter(product => product.stock <= 0)
        return nonExistingProducts
}


export default {getFile, trueInStock, falseInStock}