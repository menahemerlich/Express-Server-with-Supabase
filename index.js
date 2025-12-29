import "dotenv/config"
import {createClient} from "@supabase/supabase-js"
import express from 'express'

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
)

const app = express()
const PORT = process.env.PORT
app.use(express.json())

app.post("/login", async (req, res) => {    
    const {username, password} = req.body
    if (username && password && Object.keys(req.body).length === 2){
        const userData = await supabase.from("users").select("*").eq("username", username).eq("password", password)
        const user = userData.data        
        if (user.length > 0){
            res.status(200).send("Login successful")
        } else {
            res.status(400).send("Wrong username or password")
        }
    } else {
        res.status(400).send("Missing data")
    }
})

app.get("/products", async(req, res) => {
    const {username, password} = req.headers
    if (username && password){
        const userData = await supabase.from("users").select("*").eq("username", username).eq("password", password)
        const user = userData.data
        if (user.length > 0){
            const productsData = await supabase.from("products").select("*")
            const products = productsData.data
            res.status(200).send(products)
        } else {
            res.status(400).send("Wrong username or password")
        }
    } else {
        res.status(400).send("Missing data")
    }
})

app.listen(PORT, () => {
    console.log(`Server running on http:localhost:${PORT}`);
});
