import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import Section from "../components/Section";
import Newsletter from "../components/Newsletter";
import { faker } from "@faker-js/faker";
import axios from "axios";
import { PEXELS_API_KEY } from "./ApiPage";

// Helper to fetch images from Pexels
const fetchPexelsImages = async (query = "technology", count = 3) => {
  try {
    const response = await axios.get(
      `https://api.pexels.com/v1/search?query=${query}&per_page=${count}`,
      { headers: { Authorization: PEXELS_API_KEY } }
    );
    return response.data.photos.map(photo => photo.src.medium);
  } catch (error) {
    console.error("Error fetching Pexels images:", error);
    return [];
  }
};

export default function HomePage() {
  const [articles, setArticles] = useState([]);
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeContent = async () => {
      const articleImages = await fetchPexelsImages("technology", 3);
      const tutorialImages = await fetchPexelsImages("coding", 3);

      setArticles(
        articleImages.map((url, i) => ({
          id: i.toString(),
          title: faker.lorem.sentence(),
          description: faker.lorem.paragraph(),
          image: url,
        }))
      );

      setTutorials(
        tutorialImages.map((url, i) => ({
          id: i.toString(),
          title: faker.hacker.phrase(),
          description: faker.lorem.sentences(2),
          image: url,
        }))
      );

      setLoading(false);
    };

    loadHomeContent();
  }, []);

  return (
    <div>
      <Hero />
      <div className="container my-4">
        {loading ? (
          <p>Loading content...</p>
        ) : (
          <>
            <Section title="Articles" items={articles} link="/articles" />
            <Section title="Tutorials" items={tutorials} link="/tutorials" />
          </>
        )}
        <Newsletter />
      </div>
    </div>
  );
}
