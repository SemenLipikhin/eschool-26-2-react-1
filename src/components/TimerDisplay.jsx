function TimerDisplay({ seconds }) {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const remainder = String(seconds % 60).padStart(2, "0");
  return <p className="timer-display">{minutes}:{remainder}</p>;
}
export default TimerDisplay;
