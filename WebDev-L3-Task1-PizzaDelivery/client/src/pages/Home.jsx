import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import PizzaCard from "../components/PizzaCard";
import "../styles/Home.css";

function Home() {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    fetchPizzas();
  }, []);

  const fetchPizzas = async () => {
    try {
      const res = await API.get("/pizza/all");
      setPizzas(res.data.pizzas);
    } catch (error) {
      console.log(error);
    }
  };

  const scrollToPizzas = () => {
    document.getElementById("pizzas")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <Navbar />

      <main className="home-page">

        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-badge">🍕 Freshly Made</span>

            <h1>
              Delicious Pizza,
              <br />
              <span>Delivered To Your Door</span>
            </h1>

            <p>
              Hot, fresh and delicious pizzas made with quality ingredients.
              <br />
              Order your favourite pizza and enjoy it at home.
            </p>

            <button className="hero-btn" onClick={scrollToPizzas}>
              🍕 Explore Pizzas
            </button>
          </div>

          <div className="hero-image-container">
            <div className="hero-circle"></div>

            <img
              src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=90"
              alt="Delicious Pizza"
              className="hero-pizza-image"
            />
          </div>
        </section>

        {/* MENU SECTION */}
        <section className="menu-section" id="pizzas">
          <span className="menu-label">OUR MENU</span>

          <h2>Our Special Pizzas</h2>

          <p className="menu-subtitle">
            Choose your favourite and order now!
          </p>

          <div className="pizza-grid">
            {pizzas.map((pizza) => (
              <PizzaCard key={pizza._id} pizza={pizza} />
            ))}
          </div>
        </section>

      </main>
    </>
  );
}

export default Home;