import React, { useEffect, useState } from "react";
import PixaInput from "./pixaInput";
import PixaInfo from "./pixaInfo";
import { fetchPixaImages } from "../service/pixaService";

export default function AppPixa() {
  const [items, setItems] = useState([]);
  const [term, setTerm] = useState("cats");
  const [loading, setLoading] = useState(false);

  const doApi = async (q) => {
    const query = (q || "").trim();
    if (!query) return;

    const key = `pixa_cache:${query.toLowerCase()}`;
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const cached = JSON.parse(raw);
        if (Array.isArray(cached)) {
          setTerm(query);
          setItems(cached);
          setLoading(false);
          return;
        }
      }
    } catch {}

    setTerm(query);
    setItems([]);
    setLoading(true);
    try {
      const hits = await fetchPixaImages(query);
      setItems(hits);
    } catch (err) {
      console.error(err);
      alert("There is a problem fetching from Pixabay. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    doApi("cats");
  }, []);

  return (
    <div className="container">
      <h2 className="mt-2">Pixa app</h2>
      <PixaInput doApi={doApi} />
      <PixaInfo term={term} items={items} loading={loading} />
    </div>
  );
}
