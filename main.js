import express from "express"
import clintInteractionRouter from "./routes/basic_clint_interaction.js"
import cartRouter from "./routes/cartRoutes.js"
import productsRouter from "./routes/products.js"

const app = express()
const PORT = process.env.PORT

app.use(express.json())
app.use("/clint", clintInteractionRouter)
app.use("/cart", cartRouter)
app.use("/products", productsRouter)


app.listen(PORT ,()=>{
    console.log("server running")
})