import Header from "./components/Header";
import Container from "./components/Container";
import BookOrder from "./components/BookOrder";
import CardsControlled from "./components/CardsControlled";
import CardsUncontrolled from "./components/CardsUncontrolled";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Container />
      <BookOrder />
      <CardsControlled />
      <CardsUncontrolled />
    </>
  );
}

export default App;
