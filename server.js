const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}
connectDB();

 const User = require('./models/User');


const app = express();


app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to the User API');
});

 app.get('/users', async (req, res) => {
   try {
     const users = await User.find(); 
     res.json(users);
   } catch (error) {
     res.status(500).json({ message: error.message });
   }
 });


 app.post('/users', async (req, res) => {
   try {
     console.log(`ff`);
     const { name, email, age, role, password 
      } = req.body;
      console.log(req.body);
     const newUser = new User({ name, email, age, role, password });
     console.log(newUser);
     await newUser.save(); 
     res.status(201).json(newUser);
   } catch (error) {
     res.status(400).json({ message: error.message });
   }
 });


 app.put('/users/:id', async (req, res) => {
   try {
     const { id } = req.params;
     const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
     if (!updatedUser) return res.status(404).json({ message: 'User not found' });
     res.json(updatedUser);
   } catch (error) {
     res.status(400).json({ message: error.message });
   }
 });


 app.delete('/users/:id', async (req, res) => {
   try {
     const { id } = req.params;
     const deletedUser = await User.findByIdAndDelete(id);
     if (!deletedUser) return res.status(404).json({ message: 'User not found' });
     res.json({ message: 'User deleted successfully' });
   } catch (error) {
     res.status(500).json({ message: error.message });
   }
 });


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));