import { useEffect, useState } from "react";
import Pizzacard from "../components/Pizzacard";
import api from "../api";

function OrderPizza() {
  const [menu, setMenu] = useState([]);
  const [order, setOrder] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    api
      .get("/menu")
      .then((res) => setMenu(res.data))
      .catch((err) => console.error("Error fetching menu: ", err));
  }, []);

  const handleOrder = (name, price) => {
    setOrder((prev) => [...prev, name]);
    setTotal((prev) => prev + price);
  };

  const menugrid = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    margin: "20px",
  };
  return (
    <div style={{ backgroundColor: "#67022eff", padding: "10px" }}>
      <h2 style={{ color: "#050002ff", textAlign: "center" }}>
        Life Happens, Pizza Helps: Bite Into Joy
      </h2>
      <div style={menugrid}>
        {menu.map((item) => (
          <Pizzacard
            key={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
            ingredients={item.ingredients}
            toppings={item.toppings}
            onOrder={handleOrder}
          />
        ))}
      </div>

      {order.length > 0 && (
        <div
          style={{
            border: "5px solid black",
          }}
        >
          <h2 style={{ textAlign: "center" }}>
            <strong>Ordered Pizzas</strong>
          </h2>
          <ul
            style={{
              listStyle: "number",
              fontWeight: "bold",
              marginLeft: "20px",
              fontSize: "20px",
            }}
          >
            {order.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
            <h3 style={{ textAlign: "center" }}>Total Cost: ${total}</h3>
          </ul>
        </div>
      )}
    </div>
  );
}

export default OrderPizza;
