function Card({ title, description, backgroundColor, children }) {
  return (
    <article className="card" style={backgroundColor ? { backgroundColor } : undefined}>
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </article>
  );
}

export default Card;
