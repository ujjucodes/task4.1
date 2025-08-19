import { useEffect, useState } from "react";
import Card from "../components/Card";
import { faker } from "@faker-js/faker";
import axios from "axios";
import { PEXELS_API_KEY } from "./ApiPage";  // adjust path if needed


// Function to fetch images from Pexels
const fetchPexelsImages = async (query = "technology", count = 10) => {
  try {
    const response = await axios.get(
      `https://api.pexels.com/v1/search?query=${query}&per_page=${count}`,
      { headers: { Authorization: PEXELS_API_KEY } }
    );
    return response.data.photos.map(photo => photo.src.medium);
  } catch (error) {
    console.error("Error fetching images from Pexels:", error);
    return [];
  }
};

export default function ArticlesPage() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const loadArticles = async () => {
      const imageUrls = await fetchPexelsImages("technology", 10);

      const articlesData = imageUrls.map((url, i) => ({
        id: i.toString(),
        title: faker.lorem.sentence(),          // Random title
        description: faker.lorem.paragraph(),   // Random description
        image: url,                             // Pexels image
      }));

      setArticles(articlesData);
    };

    loadArticles();
  }, []);

  return (
    <div className="container my-4">
      <h1>All Articles</h1>
      <div className="row">
        {articles.map(article => (
          <div key={article.id} className="col-md-4 mb-3">
            <Card item={article} />
          </div>
        ))}
      </div>
    </div>
  );
}
