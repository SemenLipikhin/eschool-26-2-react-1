function OrderSummary({ booksCount, total }) {
  return <div className="summary"><p>Количество книг: {booksCount}</p><p><strong>Итого: {total} ₽</strong></p></div>;
}
export default OrderSummary;
