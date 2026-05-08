// this is a file containing bunches of fake data for testing...
// is just going to run when ever we want to seed our database or add stuff to our dta base to play with
// import pkg from '@prisma/client';
// const { prismaClient } = pkg;

// import { PrismaClient } from '@prisma/client';
import PrismaPkg from "@prisma/client"; // the prisma client library helps us have auto completion and type definitions
import 'dotenv/config'


let adapterOption;
try {
    const adapterPkg = await import("@prisma/adapter-pg");
    // The package exports a named `PrismaPg` factory/class. Instantiate it with the connection string.
    if (adapterPkg.PrismaPg) {
        adapterOption = new adapterPkg.PrismaPg(process.env.DATABASE_URL);
    } else if (adapterPkg.default && adapterPkg.default.PrismaPg) {
        adapterOption = new adapterPkg.default.PrismaPg(process.env.DATABASE_URL);
    } else if (typeof adapterPkg.default === "function") {
        adapterOption = adapterPkg.default(process.env.DATABASE_URL);
    } else if (typeof adapterPkg === "function") {
        adapterOption = adapterPkg(process.env.DATABASE_URL);
    } else {
        adapterOption = undefined;
    }
} catch (err) {
    adapterOption = undefined;
}

const { PrismaClient } = PrismaPkg;

if (!adapterOption && !process.env.PRISMA_ACCELERATE_URL) {
    console.error(
        "Prisma adapter not found. Install it with: npm install @prisma/adapter-pg\nOR set the environment variable PRISMA_ACCELERATE_URL and provide accelerateUrl to PrismaClient."
    );
    process.exit(1);
}

const prisma = new PrismaClient({
    adapter: adapterOption,
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});


const creatorId = 2;

const movies = [
  {
    title: "Inception",
    description: "A skilled thief enters dreams to steal secrets.",
    releaseYear: 2010,
    genres: ["Sci-Fi", "Action", "Thriller"],
    director: "Christopher Nolan",
    rating: 8.8,
    overview: "A mind-bending journey through layered dreams and reality.",
    posterUrl: "https://example.com/inception.jpg",
    createdById: creatorId
  },

  {
    title: "The Dark Knight",
    description: "Batman faces the Joker in Gotham City.",
    releaseYear: 2008,
    genres: ["Action", "Crime", "Drama"],
    director: "Christopher Nolan",
    rating: 9.0,
    overview: "A chaotic villain pushes Gotham to its limits.",
    posterUrl: "https://example.com/dark-knight.jpg",
    createdById: creatorId
  },

    {
    title: "Interstellar",
    description: "A team travels through a wormhole to save humanity.",
    releaseYear: 2014,
    genres: ["Sci-Fi", "Adventure", "Drama"],
    director: "Christopher Nolan",
    rating: 8.6,
    overview: "Exploration of space, time, and human survival.",
    posterUrl: "https://example.com/interstellar.jpg",
    createdById: creatorId
    },

    {
    title: "Parasite",
    description: "A poor family schemes to become employed by a wealthy family.",
    releaseYear: 2019,
    genres: ["Drama", "Thriller"],
    director: "Bong Joon-ho",
    rating: 8.6,
    overview: "A sharp social commentary wrapped in suspense.",
    posterUrl: "https://example.com/parasite.jpg",
    createdById: creatorId
    },

    {
    title: "Avengers: Endgame",
    description: "The Avengers assemble for a final showdown.",
    releaseYear: 2019,
    genres: ["Action", "Adventure", "Sci-Fi"],
    director: "Anthony Russo, Joe Russo",
    rating: 8.4,
    overview: "The epic conclusion to the Infinity Saga.",
    posterUrl: "https://example.com/endgame.jpg",
    createdById: creatorId
    },

    {
    title: "The Matrix",
    description: "A hacker discovers the reality is a simulation.",
    releaseYear: 1999,
    genres: ["Sci-Fi", "Action"],
    director: "The Wachowskis",
    rating: 8.7,
    overview: "A revolutionary sci-fi story about reality and control.",
    posterUrl: "https://example.com/matrix.jpg",
    createdById: creatorId
    },

    {
    title: "Gladiator",
    description: "A betrayed general seeks revenge in Rome.",
    releaseYear: 2000,
    genres: ["Action", "Drama", "History"],
    director: "Ridley Scott",
    rating: 8.5,
    overview: "A powerful story of honor and vengeance.",
    posterUrl: "https://example.com/gladiator.jpg",
    createdById: creatorId
    },

    {
    title: "Titanic",
    description: "A love story aboard the ill-fated ship.",
    releaseYear: 1997,
    genres: ["Romance", "Drama"],
    director: "James Cameron",
    rating: 7.9,
    overview: "Love and tragedy on the Titanic.",
    posterUrl: "https://example.com/titanic.jpg",
    createdById: creatorId
    },

    {
    title: "The Shawshank Redemption",
    description: "Two imprisoned men bond over years.",
    releaseYear: 1994,
    genres: ["Drama"],
    director: "Frank Darabont",
    rating: 9.3,
    overview: "Hope and friendship inside prison walls.",
    posterUrl: "https://example.com/shawshank.jpg",
    createdById: creatorId
    },

    {
    title: "Spider-Man: Into the Spider-Verse",
    description: "Multiple Spider-People team up across dimensions.",
    releaseYear: 2018,
    genres: ["Animation", "Action", "Adventure"],
    director: "Bob Persichetti, Peter Ramsey, Rodney Rothman",
    rating: 8.4,
    overview: "A visually stunning multiverse adventure.",
    posterUrl: "https://example.com/spiderverse.jpg",
    createdById: creatorId
    }
  
];

const main = async () => {

  console.log(process.env.DATABASE_URL);
  console.log("seeding movies...");

  for (const movie of movies) {
    await prisma.movie.create({
      data: movie
    });

    console.log(`Created Movie ${movie.title}`);
  }

  console.log("Seeding completed!");
};

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });