const points = ["Пункт 1 — ул. Ленина, 10", "Пункт 2 — ул. Мира, 25", "Пункт 3 — ул. Центральная, 5"];

function DeliveryOptions({ delivery, onChange }) {
  return (
    <fieldset>
      <legend>Доставка</legend>
      <label><input type="radio" name="delivery" checked={delivery.method === "pickup"} onChange={() => onChange({ method: "pickup" })} />Самовывоз</label>
      <label><input type="radio" name="delivery" checked={delivery.method === "courier"} onChange={() => onChange({ method: "courier" })} />Курьер</label>
      {delivery.method === "courier" ? (
        <>
          <label>Адрес<input value={delivery.address} onChange={(event) => onChange({ address: event.target.value })} placeholder="Улица, дом, квартира" /></label>
          <label><input type="checkbox" checked={delivery.giftWrap} onChange={(event) => onChange({ giftWrap: event.target.checked })} />Подарочная упаковка (+100 ₽)</label>
        </>
      ) : (
        <label>Пункт выдачи<select value={delivery.point} onChange={(event) => onChange({ point: event.target.value })}>
          {points.map((point) => <option key={point} value={point}>{point}</option>)}
        </select></label>
      )}
    </fieldset>
  );
}

export default DeliveryOptions;
