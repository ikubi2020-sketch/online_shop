import express from "express"

const router = express.Router();

router.get("/",async, (req, res)=> {
    
})

// GET "/cart" return cart of customer by costumerID
// POST "cart/item" adding an item from customer cart
// DELETE "/cart/item/:productID" removed a product from a cart
// POST "/order/checkout" add a new order to the file and checking out of the system



export default router