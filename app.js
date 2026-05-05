import express from "express";
import { PORT, APP_NAME} from "./config/db.js";
import productRouter from "./routers/productRouter.js";

const app = express();
 
app.use(express.json());

app.use("/api/products", productRouter);

app.listen(PORT, () => {
    console.log(`${APP_NAME} running on port:${PORT}`);
});