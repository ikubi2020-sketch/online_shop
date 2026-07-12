import express from "express"
import utils from "../utils.js"
import dbService from "../dbService.js"

const router = express.Router();


router.get("/filter/", async (req, res) => {
    const inStock = req.query;
        const inStokeBool = (inStoke === "true")
        const result = await dbService.isInsStoke(inStokeBool)


    res.status(result.status).json({ "result": result.result })
});

// GET "products/filter/?inStoke=True" return all products still in stoke
// GET "products/filter/?maxPrice=50" return all products with a cost lower then the filter
// GET "products/filter/?search=hobbit" return product by name 



export default router