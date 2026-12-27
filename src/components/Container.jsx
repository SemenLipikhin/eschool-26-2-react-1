import { useState } from "react";
import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";

const names = ["Семён", "Александр", "Максим", "Анна", "Мария"];

function getRandomName(currentName) {
  const availableNames = names.filter((name) => name !== currentName);

  const randomIndex = Math.floor(Math.random() * availableNames.length);

  return availableNames[randomIndex];
}

function Container() {
  const [name, setName] = useState(getRandomName);
  const [hasChanged, setHasChanged] = useState(false);

  function handleNameChange() {
    setName(getRandomName(name));
    setHasChanged(true);
  }

  return (
    <section className="panel">
      <Greeting name={name} hasChanged={hasChanged} />
      <NameChangeButton onNameChange={handleNameChange} />
    </section>
  );
}

export default Container;
