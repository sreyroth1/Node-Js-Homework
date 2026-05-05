import products from "../models/productModel.js";

// create
export const createProduct = (req, res) => {
  try {
    const { name, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({ message: "Name and price are required" });
    }

    const newProduct = {
      id: products.length + 1,
      name,
      price,
    };

    products.push(newProduct);

    console.log("Created:", newProduct);

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET BY ID
export const getProductById = (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL
export const getAllProducts = (req, res) => {
  res.json(products);
};

// UPDATE
export const updateProduct = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, price } = req.body;

    const product = products.find(p => p.id === id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (name) product.name = name;
    if (price) product.price = price;

    console.log("Updated:", product);

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
export const deleteProduct = (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Product not found" });
    }

    products.splice(index, 1);

    console.log("Deleted product with id:", id);

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};