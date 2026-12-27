function BookCard({ book, onChange }) {
  return (
    <article className="card book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>{book.price} ₽ за экземпляр</p>
      <div className="actions">
        <button type="button" aria-label={`Уменьшить количество: ${book.title}`} disabled={book.qty === 0} onClick={() => onChange({ qty: Math.max(0, book.qty - 1) })}>−</button>
        <span aria-label="Количество">{book.qty}</span>
        <button type="button" aria-label={`Увеличить количество: ${book.title}`} onClick={() => onChange({ qty: book.qty + 1 })}>+</button>
      </div>
      <label>Формат
        <select value={book.type} onChange={(event) => {
          const type = event.target.value;
          onChange(type === "paper" ? { type, cover: book.cover ?? "soft" } : { type });
        }}>
          <option value="paper">Бумажная</option>
          <option value="ebook">Электронная</option>
        </select>
      </label>
      {book.type === "paper" && <label>Обложка
        <select value={book.cover ?? "soft"} onChange={(event) => onChange({ cover: event.target.value })}>
          <option value="soft">Мягкая (+0 ₽)</option>
          <option value="hard">Твёрдая (+200 ₽)</option>
        </select>
      </label>}
    </article>
  );
}

export default BookCard;
