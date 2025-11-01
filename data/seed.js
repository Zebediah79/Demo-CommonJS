const db = require("./client");
const { createMovie } = require("./queries/movies");
const { createReview } = require("./queries/reviews");

async function createTables(dbClient) {
  try {
    const SQL = `
        DROP TABLE IF EXISTS movies CASCADE;
        DROP TABLE IF EXISTS reviews;
        DROP TABLE IF EXISTS tickets;
        
        CREATE TABLE movies(
        id SERIAL PRIMARY KEY,
        name VARCHAR(64) NOT NULL,
        release_date DATE NOT NULL,
        running_time INTEGER NOT NULL
        );
        
        CREATE TABLE reviews(
        id SERIAL PRIMARY KEY,
        content TEXT NOT NULL,
        author VARCHAR(64) NOT NULL,
        movie_id INTEGER NOT NULL REFERENCES movies(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
        );
        
        CREATE TABLE tickets(
        id SERIAL PRIMARY KEY,
        price NUMERIC NOT NULL,
        movie_id INTEGER REFERENCES movies(id)
        );
        
        CREATE TABLE movies_reviews(
        id SERIAL PRIMARY KEY,
        movie_id INTEGER NOT NULL REFERENCES movies(id) ON DELETE CASCADE,
        review_id INTEGER NOT NULL REFERENCES reviews(id) ON DELETE CASCADE);
        `;

    await dbClient.query(SQL);
    console.log("Tables created.");
  } catch (err) {
    console.error(err);
  }
}

async function seedDB() {
  console.log("Connecting to database...");

  await db.connect();
  console.log("Connected succesfully.");
  await createTables(db);
  const movie1 = await createMovie({
    name: "Batman",
    releaseDate: "1990-08-10",
    runningTime: 120,
  });
  console.log(movie1);
  const movie2 = await createMovie({
    name: "Titanic",
    releaseDate: "1998-04-20",
    runningTime: 120,
  });
  console.log(movie2);
  const review1 = await createReview("Best movie ever.", "ZLA", movie1.id);
  const review2 = await createReview("Worst movie ever.", "ZLA", movie2.id);
  await db.end();
  console.log("Connection stopped.");
}

seedDB();
