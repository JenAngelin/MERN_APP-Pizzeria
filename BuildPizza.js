import { useEffect, useState } from "react";
import api from "../api";
import Ingredientscard from "../components/IngredientCard";

function BuildPizza() {
  const [ingredients, setIngredients] = useState([]);
  const [selected, setSelected] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    api
      .get("/ingredient")
      .then((res) => setIngredients(res.data))
      .catch((err) => console.error("Error: ", err));
  }, []);

  //selection of an ingredient
  const toggleIngredient = (ingredient) => {
    let updated;
    if (selected.includes(ingredient)) {
      updated = selected.filter((i) => i !== ingredient);
    } else {
      updated = [...selected, ingredient];
    }
    setSelected(updated);
    calculateTotal(updated);
  };

  //To calculate total price of the selected ingredients
  const calculateTotal = (items) => {
    let sum = 0;
    items.forEach((i) => {
      const ing = ingredients.find((x) => x.name === i);
      if (ing) {
        sum += ing.price;
      }
    });
    setTotal(sum);
  };

  const menugrid = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    margin: "20px",
  };

  return (
    <div style={{ backgroundColor: "#67022eff", padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Build Your Pizza !!!</h2>

      <div
        style={{
          marginTop: "20px",
          paddingLeft: "100px",
          paddingRight: "100px",
        }}
      >
        <div style={menugrid}>
          {ingredients.map((ing) => (
            <Ingredientscard
              key={ing._id}
              image={ing.image}
              name={ing.name}
              price={ing.price}
              selected={selected.includes(ing.name)}
              onToggle={() => toggleIngredient(ing.name)}
            />
          ))}
        </div>

        <h4 style={{ marginLeft: "30px", fontSize: "30px" }}>
          Total Cost: ${total}
        </h4>
        <h2 style={{ textAlign: "center" }}>
          <strong>We'll be back with you PIZZA soon...</strong>
        </h2>
      </div>
    </div>
  );
}

export default BuildPizza;
