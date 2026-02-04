import express from "express";
import { config } from "dotenv";
config();
import { addData, getData } from "./utils/file-manage.js";

const app = express();
const PORT = Number(process.env.PORT);

app.use(express.json());

//GET
app.get("/products", async (_req, res) => {
  const products = await getData();
  return res.status(200).json(products);
});

//GET (BY ID)
app.get("/products/:id", async (req, res) => {
  const id = Number(req.params?.id);
  const products = await getData();
  const product = products.find((el) => el.id === id);
  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }
  return res.status(200).json(product);
});

//POST
app.post("/products", async (req, res) => {
  const products = await getData();

  const id = products.length ? products.at(-1)?.id + 1 : 1;
  const newProduct = { id, ...req.body };

  products.push(newProduct);
  await addData(products);

  return res.status(201).json(newProduct);
});

//PATCH
app.patch("/products/:id", async (req, res) => {
  const products = await getData();
  const id = Number(req.params?.id);
  const index = products.findIndex((el) => el.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Produxt not found" });
  }
  products[index] = { id, ...req.body };
  await addData(products);
  return res.status(200).json(products[index]);
});

//DELETE
app.delete('/products/:id', async (req, res) => {
  const products = await getData();
  const id = Number(req.params?.id);
  const index = products.findIndex((el) => el.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }
  products.splice(index, 1);
  await addData(products);
  return res.status(200).json({})
})

app.listen(PORT, () => console.log("Server running on PORT", PORT));
