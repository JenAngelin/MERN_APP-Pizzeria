function Pizzacard({ name, price, ingredients, toppings, image, onOrder }) {
  const cardStyle = {
    display: "flex",
    gap: "20px",
    border: "1px solid black",
    borderRadius: "8px",
    padding: "20px",
    margin: "15px ",
    backgroundColor: "#c44b4bff",
  };

  const imgStyle = {
    width: "150px",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px",
  };

  const pizzaleft = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const btnstyle = {
    width: "100px",
    borderRadius: "5px",
    padding: "5px",
    backgroundColor: "#97e657ff",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <div style={cardStyle}>
      <div style={pizzaleft}>
        <img src={image} alt={name} style={imgStyle} />
        <p style={{ fontSize: "18px", fontWeight: "bold" }}>
          <strong>${price}</strong>
        </p>
        <button style={btnstyle} onClick={() => onOrder(name, price)}>
          ORDER
        </button>
      </div>

      <div>
        <h3 style={{ fontSize: "20px" }}>{name}</h3>
        {ingredients.length > 0 && (
          <p>
            <strong>Ingredients: </strong>
            {ingredients.join(", ")}
          </p>
        )}
        {toppings.length > 0 && (
          <p>
            <strong>Toppings: </strong>
            {toppings.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}

export default Pizzacard;
