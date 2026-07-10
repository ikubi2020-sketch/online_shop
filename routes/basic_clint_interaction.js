import express from "express"
import utils from "../utils.js"
import dbService from "../dbService.js"

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json("hello this API manage books shop")
});

router.get("/health", (req, res) => {
    res.status(200).json("this server has a migraine")
});

router.get("/account/balance/:id", async (req, res) => {
    const  result = await dbService.getBalance(req.params.id)
    res.status(result.status).json({"result" : result.result})
});

// GET "/order" return list of custo

export default router