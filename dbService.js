import utils from "./utils.js"

async function getBalance(idParam) {
    const customers = await utils.getFile("customers")
    const id = parseInt(idParam)
    if (isNaN(id)) {
        return { "status": 400, "result": `${id} is not a number` }
    } else
        try {
            const customer = customers.find(customer => customer.customerId === id)
            if (!customer) {
                return { "status": 404, "result": "customer not found" }
            }
            else return { "status": 200, "result": `customer ${id} has ${customer.balance}` }
        } catch (error) {
            console.log("error found", error.message)
            return { "status": 400, "result": `${error}` }
        }
};



async function getOrders(idParam) {
    const orders = await utils.getFile("orders")
    const id = Number(idParam)
    console.log(id);
    if (isNaN(id))
        return { "status": 400, "result": `${id} is not a number` }
    try {
        const clintOrders = orders.filter(order => order.customerId === id)
        if (clintOrders.length === 0)
            return { "status": 404, "result": `customer ${id} has no orders` }
        else return { "status": 200, "result": clintOrders }
    } catch (error) {
        console.log("error found", error.message)
        return { "status": 400, "result": `${error}` }
    }
};

export default { getBalance,  getOrders }