function Ingredientscard({ name, price, image, onToggle, selected }) {
  const cardStyle = {
    display: "flex",
    gap: "50px",
    border: "1px solid black",
    borderRadius: "10px",
    margin: "10px",
    padding: "20px",
    backgroundColor: "#c44b4bff",
  };

  const imgStyle = {
    width: "150px",
    height: "150px",
    objectFit: "cover",
    borderRadius: "50%",
  };

  const left = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontWeight: "bold",
  };

  const right = {
    textAlign: "center",
    padding: "10px",
    marginTop: "20px",
    alignItems: "center",
    textTransform: "uppercase",
  };

  const btnstyle = {
    borderRadius: "5px",
    width: "70%",
    padding: "10px",
    backgroundColor: "#82d26bff",
    fontWeight: "bold",
  };

  return (
    <div style={cardStyle}>
      <div style={left}>
        <img src={image} alt={name} style={imgStyle} />
        <p>
          <strong>${price}</strong>
        </p>
        <button style={btnstyle} onClick={onToggle}>
          <strong>{selected ? "ADDED" : "ADD"}</strong>
        </button>
      </div>
      <div style={right}>
        <h2>{name}</h2>
      </div>
    </div>
  );
}

export default Ingredientscard;
