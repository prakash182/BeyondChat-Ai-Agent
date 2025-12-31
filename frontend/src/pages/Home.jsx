import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchArticles } from "../services/api";

export default function Home() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetchArticles().then((res) => setArticles(res.data));
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
      <h1>BeyondChats Articles</h1>

      {articles.map((a) => (
        <div
          key={a._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "6px",
          }}
        >
          <Link
            to={`/article/${a._id}`}
            style={{ textDecoration: "none", color: "#333" }}
          >
            <h3>{a.title}</h3>
          </Link>

          <small>
            {a.isGenerated ? "AI Updated Article" : "Original Article"}
          </small>
        </div>
      ))}
    </div>
  );
}
