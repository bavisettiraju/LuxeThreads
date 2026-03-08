const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

/* GET PRODUCTS FROM API */
app.get("/products", async (req, res) => {
  try {

    const response = await axios.get("https://fakestoreapi.com/products");

    // format data for frontend
    const products = response.data.map(p => ({
      id: p.id,
      name: p.title,
      category: p.category,
      price: p.price,
      description: p.description,
      material: "N/A",
      image: p.image
    }));

    res.json(products);

  } catch (error) {

    console.log(error);
    res.status(500).json({ message: "Error fetching products" });

  }
});

/* DELETE (frontend only simulation) */
app.delete("/products/:id", (req, res) => {

  const id = req.params.id;

  res.json({
    message: `Product ${id} deleted (simulation)`
  });

});

/* START SERVER */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});