const router = require("./routes/studentRoutes");
const express = require("express");
const cors = require("cors");
const errorHandler = require("./middlewares/errorHandler");
const app = express();

const port = 3000;

app.use(cors());
app.use(express.json());

app.use("/students" , router)


app.use(errorHandler); 



app.listen(port , () => console.log(`App is runnig on PORT ${port}`))