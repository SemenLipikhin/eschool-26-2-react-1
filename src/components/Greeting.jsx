function Greeting({ name, hasChanged }) {
  return (
    <div>
      <h1>
        {hasChanged
          ? `Привет, у тебя поменялось имя, теперь ты ${name}!`
          : `Привет, ${name}!`}
      </h1>
    </div>
  );
}

export default Greeting;
