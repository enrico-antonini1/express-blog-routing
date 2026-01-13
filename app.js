import express from "express"
import router from "./routers/post.js";

const app = express();
const port = 4000;

app.use(express.static("public"));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Prima rotta");
});

app.use("/posts", router)

app.listen(port, () => {
    console.log(`server in ascolto alla porta ${port}`)
})