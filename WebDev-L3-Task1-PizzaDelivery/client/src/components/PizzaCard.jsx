import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/PizzaCard.css";
import toast from "react-hot-toast";

function PizzaCard({ pizza }) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(pizza);
    toast.success("Pizza Added to Cart 🍕");
  };

  return (
    <div className="pizza-card">

      <img
        className="pizza-image"
        src={pizza.image || "https://placehold.co/600x400?text=Pizza"}
        alt={pizza.name}
      />

      <div className="pizza-content">

        <h2>{pizza.name}</h2>

        <p>{pizza.description}</p>

        <h3 className="price">
          ₹{pizza.price}
        </h3>

        <button
          className="add-btn"
          onClick={handleAddToCart}
        >
          🛒 Add to Cart
        </button>

      </div>

    </div>
  );
}

export default PizzaCard;