import express from 'express';
import "dotenv/config";
const app = express();
const PORT = process.env.PORT || 4000;


// Middlewares
app.use(express.json);
app.use(express.urlencoded({ extended: true }));



app.get("/", (req, res) => {
    return res.json({ message: "Hello its working" })
})


//Import routes
import ApiRoutes from "./routers/api.js";

app.use("/api", ApiRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
})
