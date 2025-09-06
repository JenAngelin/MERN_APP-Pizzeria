function Home() {
  const heroStyle = {
    backgroundColor: "#e14747ff",
    color: "White",
    padding: "40px 20px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  };

  const sectionStyle = {
    backgroundColor: "#a6b997ff",
    padding: "20px 80px 20px 80px",
    // textAlign: "center",
    fontFamily: "Arial sans-serif",
  };

  const cardStyle = {
    backgroundColor: "#fff3e0",
    padding: "20px",
    borderRadius: "10px",
    width: "250px",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
  };

  const imgStyle = {
    width: "150px",
    height: "150px",
    objectFit: "cover",
    marginBottom: "10px",
    borderRadius: "5px",
  };

  const ptag = {
    fontSize: "20px",
    flex: "1",
  };

  const divsec1 = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    margin: "40px ",
  };

  const imgp = {
    width: "300px",
    height: "200px",
    objectFit: "cover",
    borderRadius: "10px",
  };
  const divsec2 = {
    display: "flex",
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    margin: "40px ",
  };
  const divsec3 = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    margin: "40px ",
  };

  const highlight = {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    flexWrap: "wrap",
    marginTop: "20px",
  };
  return (
    <div>
      <section style={heroStyle}>
        <h1 style={{ textTransform: "uppercase" }}>
          Where Every Slice Tells a Story
        </h1>
        <p>Handcrafted pizzas made with love and the finest ingredients.</p>
      </section>

      <section style={sectionStyle}>
        <h2 style={{ textAlign: "center" }}>Our Story</h2>
        <div style={divsec1}>
          <img src="/cook1.jpg" alt="pizza" style={imgp} />
          <p style={ptag}>
            Born from a deep passion for authentic flavors and culinary
            creativity, our pizzeria is not just a place to enjoy a meal — it’s
            a sanctuary for pizza lovers, a haven where every slice tells a
            story and every bite sparks joy. From the timeless classics that
            evoke nostalgia to bold, adventurous creations that awaken your
            imagination, each pizza is a work of art, crafted with care and
            precision. Every crust is hand-stretched to achieve the perfect
            balance of crispiness and chewiness, while the toppings are
            thoughtfully combined to delight your senses. Whether you are a
            longtime pizza aficionado or a curious first-timer, our doors are
            open to welcome you into a world where flavor, passion, and
            creativity converge in every slice.
          </p>
        </div>
        <div style={divsec2}>
          <img src="/cook2.jpg" alt="pizza" style={imgp} />
          <p style={ptag}>
            We believe in celebrating freshness: hand-selected ingredients,
            vibrant herbs, the finest cheeses, and toppings bursting with
            flavor. Every dough is lovingly kneaded, every sauce simmered to
            perfection, and every pizza baked to golden, melty, cheesy
            perfection. Here, pizza transcends food — it becomes an experience,
            a journey, a shared moment of happiness with friends, family, and
            loved ones. Our kitchen is a stage where the art of pizza-making
            comes alive, from the sizzle of fresh toppings to the aroma that
            fills the air, inviting you to savor each mouthwatering bite. Every
            visit is an opportunity to explore new flavors, create memories, and
            indulge in culinary delight.
          </p>
        </div>
        <div style={divsec3}>
          <img src="/cook3.jpg" alt="pizza" style={imgp} />
          <p style={ptag}>
            Step inside our pizzeria, and you’ll discover a world of aroma,
            color, and taste where passion meets flavor, tradition meets
            innovation, and every creation is designed to delight your senses.
            Come taste the magic, share the joy, and experience the ultimate
            pizza adventure — one unforgettable slice at a time! From the moment
            you walk in, the warm ambiance and inviting atmosphere set the stage
            for a memorable dining experience. Watch our chefs at work, hear the
            lively chatter of fellow pizza lovers, and let the fusion of
            flavors, textures, and aromas transport you to a place where every
            meal is a celebration of life’s simple pleasures. Whether it’s a
            casual lunch, a family gathering, or a late-night craving, we
            promise each visit will leave you smiling and eagerly anticipating
            your next slice.
          </p>
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>Pizza Highlights</h2>

        <div style={highlight}>
          <div style={cardStyle}>
            <h3>Cheese Pulls That Make You Smile</h3>
            <img src="/cheese.jpg" alt="cheese" style={imgStyle} />
            <p>Every slice loaded with melty, gooey goodness</p>
          </div>
          <div style={cardStyle}>
            <h3>Toppings As Creative As You</h3>
            <img src="/top.jpg" alt="toppings" style={imgStyle} />
            <p>Mix and match you favourite flavours</p>
          </div>
          <div style={cardStyle}>
            <h3>Slice Of Joy</h3>
            <img src="/slice.jpg" alt="slice" style={imgStyle} />
            <p>Each pizza is baked to perfection and served with love</p>
          </div>
        </div>
      </section>

      <footer
        style={{ textAlign: "center", padding: "30px", fontSize: "18px" }}
      >
        "Happiness is a Hot Slice - Delivered to You!"
      </footer>
    </div>
  );
}

export default Home;
