import React, { useEffect, useState } from "react";
import axios from "axios";
import PixaInput from "./pixaInput";
import PixaInfo from "./pixaInfo";

export default function AppPixa() {
  const [items, setItems] = useState([]);
  const [term, setTerm] = useState("cats"); // ברירת מחדל: חתולים
  const [loading, setLoading] = useState(false);

  const doApi = async (q) => {
    const query = (q || "").trim();
    if (!query) return;
    setTerm(query);
    setItems([]);
    setLoading(true);
    try {
      const key = process.env.REACT_APP_PIXABAY_KEY;
      const { data } = await axios.get("https://pixabay.com/api/", {
        params: {
          key,
          q: query,
          image_type: "photo",
          per_page: 24,
          safesearch: true,
          orientation: "horizontal",
        },
      });
      setItems(data?.hits || []);
    } catch (err) {
      console.error(err);
      alert("There is a problem fetching from Pixabay. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    doApi("cats"); // פתיחה אוטומטית על חתולים
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container">
      <h2 className="mt-2">Pixa app</h2>
      <PixaInput doApi={doApi} />
      <PixaInfo term={term} items={items} loading={loading} />
    </div>
  );
}
