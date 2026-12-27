import { useEffect, useState } from "react";
import QuoteCard from "./QuoteCard";
import CategorySelect from "./CategorySelect";

function Quotes() {
  const [category, setCategory] = useState("");
  const [requestId, setRequestId] = useState(0);
  // A result belongs to one request; a new request is loading until it resolves.
  const [result, setResult] = useState({ requestId: -1, quote: null, status: "loading", error: "" });
  const status = result.requestId === requestId ? result.status : "loading";

  function changeCategory(value) {
    setCategory(value);
    setRequestId((id) => id + 1);
  }

  function randomQuote() {
    setCategory("");
    setRequestId((id) => id + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    const url = requestId === 0
      ? "/api/quoteoftheday"
      : category ? `/api/randomquotes?categories=${encodeURIComponent(category)}` : "/api/randomquotes";

    async function loadQuote() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Ошибка HTTP ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data) || !data[0]?.quote) throw new Error("Цитата не найдена");
        if (!controller.signal.aborted) {
          setResult({ requestId, quote: data[0], status: "ready", error: "" });
        }
      } catch (error) {
        if (error.name === "AbortError" || controller.signal.aborted) return;
        setResult({ requestId, quote: null, status: "error", error: error.message });
      }
    }

    loadQuote();
    return () => controller.abort();
  }, [category, requestId]);

  return (
    <section className="panel">
      <h2>Цитаты</h2>
      <div className="actions">
        <CategorySelect value={category} onChange={changeCategory} />
        <button type="button" onClick={randomQuote}>Получить случайную цитату</button>
      </div>
      {status === "loading" && <p role="status">Загрузка...</p>}
      {status === "error" && <p role="alert">Не удалось загрузить цитату: {result.error}</p>}
      {status === "ready" && <QuoteCard quote={result.quote} />}
    </section>
  );
}

export default Quotes;
