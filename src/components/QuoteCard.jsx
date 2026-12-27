function QuoteCard({ quote }) {
  return (
    <figure className="quote">
      <blockquote>{quote.quote}</blockquote>
      <figcaption>— {quote.author || "Автор неизвестен"}</figcaption>
    </figure>
  );
}
export default QuoteCard;
