import express from 'express';
import movieRoutes from './routes/movieRoutes.js';
import authRoutes from './routes/authRoutes.js';
import watchlistRoutes from './routes/watchlistRoutes.js'
import { config } from 'dotenv';
import { connectDB, disconnectDB } from './config/db.js';

config();
connectDB();

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Import and use movie routes
app.use('/movies', movieRoutes);
http://localhost:5001/movies

// Import and use auth routes
app.use('/auth', authRoutes);
http://localhost:5001/auth

app.use('/watchlist', watchlistRoutes);
//http://localhost:5001/watchlist


app.listen(5001, () => {
  console.log('Server is running on port 5001');
});

//Handle unhandle promise rejections (e.g. database connection errors)
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  // Close the database connection
  server.close( async() => {
    await disconnectDB();
    process.exit(1);
  });

});

//Handle uncaught exceptions (e.g. syntax errors)
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  // Close the database connection
     disconnectDB();
    process.exit(1);
  
});

//Graceful shutdown on SIGTERM (e.g. Ctrl+C)
process.on('SIGTERM', async () => {
  console.log('Received SIGTERM. Shutting down gracefully...');
  await disconnectDB();
  process.exit(0);
});








//git commit -m "uy0y7877",
//git branch -M main
//git remote add origin http://tyttiyiytiyujytgyu
//git push -u origin main


// A middlewares are functions that run between a request and a response and it will
//let you run the code between those two, modifying the request, checking any permission you might want to 
// Or even stoppping the rquest before it reaches the route handler.