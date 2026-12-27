export const initialCards = [
  { id: 1, title: "Солнечный свет", description: "Доходит до Земли за 8 минут 20 секунд." },
  { id: 2, title: "Юпитер", description: "В Юпитере поместилось бы больше 1300 Земель." },
  { id: 3, title: "Нейтронная звезда", description: "Чайная ложка её вещества весила бы миллиарды тонн." },
  { id: 4, title: "Сатурн", description: "Планета с яркой системой колец." },
  { id: 5, title: "Марс", description: "На поверхности много оксида железа." },
  { id: 6, title: "Луна", description: "Естественный спутник Земли." },
  { id: 7, title: "Нептун", description: "Самая далёкая от Солнца планета." },
  { id: 8, title: "Венера", description: "Её атмосфера очень плотная и горячая." },
];

export function filterCards(cards, query) {
  const search = query.toLowerCase();
  return cards.filter((card) =>
    card.title.toLowerCase().includes(search) ||
    card.description.toLowerCase().includes(search)
  );
}
