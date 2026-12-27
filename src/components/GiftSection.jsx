function GiftSection({ isGift, giftNote, onChange }) {
  return (
    <fieldset>
      <legend>Подарок</legend>
      <label><input type="checkbox" checked={isGift} onChange={(event) => onChange({ isGift: event.target.checked })} />Это подарок</label>
      {isGift && <label>Подпись на открытке<textarea value={giftNote} onChange={(event) => onChange({ giftNote: event.target.value })} /></label>}
    </fieldset>
  );
}

export default GiftSection;
