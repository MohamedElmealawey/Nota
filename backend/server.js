const express = require('express');
const userRouter = require('./routes/userRoutes');
const { connectDB } = require('./config/db');
const taskRouter = require('./routes/taskRoutes');
require("dotenv").config();
const app = express();
const cors=require("cors");

app.use(cors({
  origin: "https://nota-frontend-one.vercel.app",
  credentials: true,
}));

app.use(express.json());
app.get('/', (req, res) => {
  res.send('API is running!');
});
app.use("/api/user",userRouter);
app.use("/api/task",taskRouter);

const PORT = process.env.PORT || 5000;
connectDB();
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});