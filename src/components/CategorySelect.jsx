const categories = [
  ["wisdom", "Мудрость"], ["life", "Жизнь"], ["love", "Любовь"],
  ["humor", "Юмор"], ["success", "Успех"], ["courage", "Смелость"],
  ["happiness", "Счастье"],
];

function CategorySelect({ value, onChange }) {
  return (
    <label>Категория
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Любая</option>
        {categories.map(([id, title]) => <option value={id} key={id}>{title}</option>)}
      </select>
    </label>
  );
}

export default CategorySelect;
