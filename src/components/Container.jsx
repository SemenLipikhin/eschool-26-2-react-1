import { useState } from "react";
import Greeting from "./Greeting";
import Card from "./Card";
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
      <div className="first-cards">
        <Card title="Солнце" description="Звезда нашей системы." backgroundColor="#fff3cb"><strong>Звезда</strong></Card>
        <Card title="Луна" description="Спутник Земли." backgroundColor="#e5e7eb" />
        <Card title="Марс" description="Красная планета." backgroundColor="#ffe4dc"><p>Четвёртая планета</p></Card>
        <Card title="Юпитер" description="Газовый гигант." backgroundColor="#f5e5cd" />
        <Card title="Земля" description="Наш дом." backgroundColor="#dcfce7"><em>Планета жизни</em></Card>
        <Card title="Нептун" description="Восьмая планета." backgroundColor="#dbeafe"><small>Ледяной гигант</small></Card>
      </div>
    </section>
  );
}

export default Container;
