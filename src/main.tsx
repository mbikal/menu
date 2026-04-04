import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];


function App() {
    return (
        <div className="container">
            <Header />
            <Menu />
            <Footer />
        </div>);
}
type PizzaProps = {
    pizzaObject: {
        name: string;
        ingredients: string;
        price: number;
        photoName: string;
        soldOut: boolean;
    };
}
function Pizza({pizzaObject}: PizzaProps) {
    //if (pizzaObject.soldOut) return null;
    return (
    <div className= {`pizza ${pizzaObject.soldOut ? 'sold-out' : ''}`}>
        <img src = {pizzaObject.photoName} alt={pizzaObject.name} />
        <div className="pizza-info">
            <h3>{pizzaObject.name}</h3>
            <p>{pizzaObject.ingredients}</p>
            <span>{pizzaObject.soldOut ? 'SOLD OUT' : `$${pizzaObject.price}`}</span>
        </div>
    </div>)
    ;
}

function Header() {
    //const style={color: 'red', fontSize: '48px', textTransform: 'uppercase'};
    return <header className="header"><h1>Fast React Pizza Co.</h1></header>;
}

function Menu(){
  const pizzas = pizzaData;
  const numPizzas = pizzas.length;
    return (
    <main className = "menu">
        <h2>Our Menu</h2>
        {numPizzas > 0 ? (
          <React.Fragment>
          <p>Authentic Italian Pizza</p>
          <ul className="pizzas">
            {
             pizzas.map(
              (pizza)=> <Pizza pizzaObject={pizza} key={pizza.name} />
              )
            };
        </ul>
        </React.Fragment>
        ) : <p>We're still working on our menu. Please come back later.</p>
        }
    </main>);
}

function Footer(){
    const hour = new Date().getHours();
    console.log(hour);
    const openHour = 10;
    const closeHour = 22;
    const isOpen = hour >= openHour && hour <= closeHour;
    console.log(isOpen); 
    //if (hour >= openHour && hour <= closeHour) alert("We're currently open until 22:00. Come visit us or order online."); else alert("Sorry, we're closed. Come back between 12:00 and 22:00.");

   // if (!isOpen) return <footer className="footer"><p>Sorry, we're closed. Come back between 12:00 and 22:00.</p></footer>;
    return <footer className="footer">
        {isOpen ? 
        <Order closeHour={closeHour} openHour={openHour}/>
         : (
         <p>Sorry, we're closed. Come back between {openHour}:00 and {closeHour}:00.</p>
        )
         }
        </footer>;
    //return React.createElement("footer", null, "We 're currently open until 22:00. Come visit us or order online.");
}
type OrderProps = {
  closeHour: number;
  openHour?: number;
};

function Order({closeHour, openHour}: OrderProps){
  return (
    <div className="order">
      <p>
        We're currently open until {openHour} to {closeHour}:00. Come visit us or order online.
      </p>
      <button className="btn">
        Order
      </button>
    </div>);
}

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
<React.StrictMode>
    <App />
</React.StrictMode>
);

