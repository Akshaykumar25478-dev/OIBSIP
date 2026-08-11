require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Pizza = require("./models/Pizza");

const pizzas = [
  {
    name: "Margherita",
    description: "Classic pizza with tomato, mozzarella and fresh basil.",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    category: "Classic",
  },
  {
    name: "Cheese Burst",
    description: "Loaded with extra creamy cheese for cheese lovers.",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=80",
    category: "Cheese",
  },
  {
    name: "Pepperoni Pizza",
    description: "Crispy pepperoni with mozzarella cheese and tomato sauce.",
    price: 449,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg",
  },
  {
    name: "Farmhouse",
    description: "Loaded with onion, capsicum, tomato and fresh vegetables.",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
  },
  {
    name: "Paneer Tikka Pizza",
    description: "Spicy paneer tikka with onion, capsicum and mozzarella.",
    price: 429,
    image:
      "https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?auto=format&fit=crop&w=800&q=80",
    category: "Indian",
  },
  {
    name: "Veggie Paradise",
    description: "A delicious mix of fresh vegetables and melted cheese.",
    price: 379,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
  },
  {
    name: "Mexican Green Wave",
    description: "Mexican style pizza with jalapeno, capsicum and cheese.",
    price: 419,
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80",
    category: "Mexican",
  },
  {
    name: "Corn & Cheese",
    description: "Sweet corn, mozzarella and creamy cheese on a crispy base.",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    category: "Veg",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log("MongoDB Connected");

    await Pizza.deleteMany({});

    await Pizza.insertMany(pizzas);

    console.log("🍕 Pizzas added successfully!");
    console.log(`Total pizzas: ${pizzas.length}`);

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

seedDatabase();