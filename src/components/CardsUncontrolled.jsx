import { useRef, useState } from "react";
import CardList from "./CardList";
import { initialCards, filterCards } from "../data/cards";

function CardsUncontrolled() {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const cards = filterCards(initialCards, query);

  function clear() {
    inputRef.current.value = "";
    setQuery("");
    inputRef.current.focus();
  }

  return (
    <section className="panel">
      <h2>Карточки — неконтролируемый фильтр</h2>
      <div className="actions">
        <label>Поиск<input ref={inputRef} onChange={(event) => setQuery(event.target.value)} placeholder="Название или описание" /></label>
        <button type="button" onClick={clear}>Очистить</button>
      </div>
      <CardList cards={cards} />
    </section>
  );
}

export default CardsUncontrolled;
