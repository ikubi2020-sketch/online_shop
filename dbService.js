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

async function isInsStoke(query) {
    const products = await utils.getFile("products")
    console.log(query);
    try {
        if (query === true) {
            console.log(query);
            const inStockProducts = await utils.trueInStock()
            console.log(inStockProducts);    
            console.log(inStockProducts)
            return { "status": 200, "result": inStockProducts }
        }
        if (query === false) {
            const notInStockProducts = await utils.falseInStock()
            return { "status": 200, "result": notInStockProducts }
        }
        else return { "status": 400, "result": "must be bool value" }
    } catch (error) {
        console.log(error)
        return { "status": 400, "result": error }
    }
};


export default { getBalance, getOrders, isInsStoke }