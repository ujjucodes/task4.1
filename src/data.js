import { faker } from "@faker-js/faker";

export const generateArticles = (count = 10) =>
  Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    title: faker.lorem.sentence(),
    description: faker.lorem.paragraph(),
    image: faker.image.urlPicsumPhotos(400, 250, true),
  }));

export const generateTutorials = (count = 10) =>
  Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    title: faker.hacker.phrase(),
    description: faker.lorem.sentences(2),
    image: faker.image.urlPicsumPhotos(400, 250, true),
  }));