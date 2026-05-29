import mongoose from 'mongoose';
mongoose.connect("mongodb+srv://vianeycazares:bts130613@cluster0.misc5mk.mongodb.net/Groceries?retryWrites=true&w=majority&appName=Products")
.then((cnn)=>console.log("Connected to MongoDB"))
.catch((error)=>console.error("Error connecting to MongoDB",error));

export default mongoose;