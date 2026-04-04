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
    name: string;
    ingredients: string;
    photoPath: string;
    price: number;
}
function Pizza(props: PizzaProps) {
    return (
    <div className="pizza">
        <img src = {props.pizzaObject.photoName} alt={props.pizzaObject.name} />
        <div className="pizza-info">
            <h3>{props.pizzaObject.name}</h3>
            <p>{props.pizzaObject.ingredients}</p>
            <span>${props.pizzaObject.price + 3}</span>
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
        {numPizzas > 0 ? (<ul className="pizzas">
            {
             pizzas.map(
              (pizza)=> <Pizza pizzaObject={pizza} key={pizza.name} />
              )
            };
        </ul>) : <p>We're still working on our menu. Please come back later.</p>
        }
    </main>);
}

function Footer(){
    const hour = new Date().getHours();
    console.log(hour);
    const openHour = 12;
    const closeHour = 23;
    const isOpen = hour >= openHour && hour <= closeHour;
    console.log(isOpen); 
    //if (hour >= openHour && hour <= closeHour) alert("We're currently open until 22:00. Come visit us or order online."); else alert("Sorry, we're closed. Come back between 12:00 and 22:00.");

    if (!isOpen) return <footer className="footer"><p>Sorry, we're closed. Come back between 12:00 and 22:00.</p></footer>;
    return <footer className="footer">
        {isOpen &&
        <div className="order">
         <p>
           We're currently open until 22:00. Come visit us or order online.
         </p>
         <button className="btn">
          Order
         </button>
         </div>
         }
        </footer>;
    //return React.createElement("footer", null, "We 're currently open until 22:00. Come visit us or order online.");
}

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
<React.StrictMode>
    <App />
</React.StrictMode>
);

