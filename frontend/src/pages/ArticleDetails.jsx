import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ArticleDetails = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    axios
      .get(`http://https://beyondchats-api-9t1a.onrender.com/api/articles/${id}`)
      .then((res) => setArticle(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!article) return <p>Loading article...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
      <h1>{article.title}</h1>

      <div style={{ marginTop: "20px", lineHeight: "1.7" }}>
        {article.content}
      </div>

      {article.references && article.references.length > 0 && (
        <div style={{ marginTop: "40px" }}>
          <h3>References</h3>
          <ul>
            {article.references.map((ref, index) => (
              <li key={index}>
                <a href={ref} target="_blank" rel="noreferrer">
                  {ref}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ArticleDetails;
