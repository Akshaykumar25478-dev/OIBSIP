const Pizza = require("../models/Pizza");

const addPizza = async (req, res) => {
  try {
    const { name, description, price, image, category } = req.body;

    const pizza = await Pizza.create({
      name,
      description,
      price,
      image,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Pizza Added Successfully",
      pizza,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find();

    res.status(200).json({
      success: true,
      pizzas,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deletePizza = async (req, res) => {
  try {
    const { id } = req.params;

    await Pizza.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Pizza Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updatePizza = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("ID:", id);
    console.log("BODY:", req.body);

    const updatedPizza = await Pizza.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    console.log("UPDATED:", updatedPizza);

    res.status(200).json({
      success: true,
      message: "Pizza Updated Successfully",
      pizza: updatedPizza,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  addPizza,
  getAllPizzas,
  deletePizza,
  updatePizza,
};