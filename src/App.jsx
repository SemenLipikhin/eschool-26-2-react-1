import Header from "./components/Header";
import Container from "./components/Container";
import BookOrder from "./components/BookOrder";
import CardsControlled from "./components/CardsControlled";
import CardsUncontrolled from "./components/CardsUncontrolled";
import Timer from "./components/Timer";
import Quotes from "./components/Quotes";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Container />
      <BookOrder />
      <CardsControlled />
      <CardsUncontrolled />
      <Timer />
      <Quotes />
    </>
  );
}

export default App;
