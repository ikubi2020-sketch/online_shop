import utils from "./utils.js"

async function getBalance(idParam) {
    const customers = await utils.getFile("customers")
    const id = parseInt(idParam)
    if (isNaN(id)){
        return {"status" : 400, "result": `${id} is not a number`}
    } else
    try {
        const customer = customers.find(customer => customer.customerId === id)
        if (!customer) {
            return {"status": 404, "result": "customer not found" }
        }
        else return {"status": 200, "result": `customer ${id} has ${customer.balance}` }
    } catch (error) {
        console.log("error found", error.message)
        return {"status" : 400, "result": `${error}`}
    }
}

export default {getBalance}