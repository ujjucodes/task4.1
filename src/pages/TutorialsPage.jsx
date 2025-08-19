import { useEffect, useState } from "react";
import Card from "../components/Card";
import { faker } from "@faker-js/faker";
import axios from "axios";
import { PEXELS_API_KEY } from "./ApiPage";


// Function to fetch images from Pexels
const fetchPexelsImages = async (query = "coding", count = 10) => {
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

export default function TutorialsPage() {
  const [tutorials, setTutorials] = useState([]);

  useEffect(() => {
    const loadTutorials = async () => {
      const imageUrls = await fetchPexelsImages("coding", 10);

      const tutorialsData = imageUrls.map((url, i) => ({
        id: i.toString(),
        title: faker.hacker.phrase(),        // Random tutorial title
        description: faker.lorem.sentences(2), // Random description
        image: url,                          // Pexels image
      }));

      setTutorials(tutorialsData);
    };

    loadTutorials();
  }, []);

  return (
    <div className="container my-4">
      <h1>All Tutorials</h1>
      <div className="row">
        {tutorials.map(tutorial => (
          <div key={tutorial.id} className="col-md-4 mb-3">
            <Card item={tutorial} />
          </div>
        ))}
      </div>
    </div>
  );
}

