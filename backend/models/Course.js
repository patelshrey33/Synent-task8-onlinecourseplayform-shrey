import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: String,
  videoUrl: String,
});

const moduleSchema = new mongoose.Schema({
  title: String,
  lessons: [lessonSchema],
});

const courseSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    price: Number,
    modules: [moduleSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
