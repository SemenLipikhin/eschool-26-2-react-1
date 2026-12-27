import { useState } from "react";
import BookCard from "./BookCard";
import DeliveryOptions from "./DeliveryOptions";
import GiftSection from "./GiftSection";
import OrderSummary from "./OrderSummary";

const initialBooks = [
  { id: 1, title: "Дюна", author: "Фрэнк Герберт", price: 900, qty: 0, type: "paper", cover: "soft" },
  { id: 2, title: "Мастер и Маргарита", author: "Михаил Булгаков", price: 400, qty: 0, type: "ebook" },
  { id: 3, title: "Атомные привычки", author: "Джеймс Клир", price: 650, qty: 0, type: "paper", cover: "soft" },
];
const initialDelivery = { method: "pickup", point: "Пункт 1 — ул. Ленина, 10", address: "", giftWrap: false };

function BookOrder() {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState(initialDelivery);
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [sent, setSent] = useState(false);

  const booksCount = books.reduce((sum, book) => sum + book.qty, 0);
  const total = books.reduce((sum, book) => {
    const extra = book.type === "paper" && book.cover === "hard" ? 200 : 0;
    return sum + book.qty * (book.price + extra);
  }, 0) + (delivery.method === "courier" && delivery.giftWrap ? 100 : 0);

  function changeBook(id, patch) {
    setBooks((previous) => previous.map((book) => book.id === id ? { ...book, ...patch } : book));
    setSent(false);
  }

  function changeDelivery(patch) {
    setDelivery((previous) => ({ ...previous, ...patch }));
    setSent(false);
  }

  function changeGift(patch) {
    if ("isGift" in patch) setIsGift(patch.isGift);
    if ("giftNote" in patch) setGiftNote(patch.giftNote);
    setSent(false);
  }

  function reset() {
    setBooks(initialBooks);
    setDelivery(initialDelivery);
    setIsGift(false);
    setGiftNote("");
    setSent(false);
  }

  function submit(event) {
    event.preventDefault();
    if (booksCount > 0) setSent(true);
  }

  const order = {
    books: books.filter((book) => book.qty > 0).map((book) => {
      if (book.type === "paper") return book;
      const { id, title, author, price, qty, type } = book;
      return { id, title, author, price, qty, type };
    }),
    delivery: delivery.method === "courier"
      ? { method: delivery.method, address: delivery.address, giftWrap: delivery.giftWrap }
      : { method: delivery.method, point: delivery.point },
    isGift,
    ...(isGift ? { giftNote } : {}),
    booksCount,
    total,
  };

  return (
    <section className="panel">
      <h2>Заказ книг</h2>
      <form onSubmit={submit}>
        <div className="book-grid">
          {books.map((book) => <BookCard key={book.id} book={book} onChange={(patch) => changeBook(book.id, patch)} />)}
        </div>
        <DeliveryOptions delivery={delivery} onChange={changeDelivery} />
        <GiftSection isGift={isGift} giftNote={giftNote} onChange={changeGift} />
        <OrderSummary booksCount={booksCount} total={total} />
        <div className="actions">
          <button type="submit" disabled={booksCount === 0}>Оформить заказ</button>
          <button type="button" onClick={reset}>Сбросить</button>
        </div>
      </form>
      {sent && <div role="status"><h3>Заказ оформлен</h3><pre>{JSON.stringify(order, null, 2)}</pre></div>}
    </section>
  );
}

export default BookOrder;
