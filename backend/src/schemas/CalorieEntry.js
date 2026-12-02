import mongoose from "mongoose";

const calorieEntrySchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    calories: { type: Number, required: true, min: 1, max: 10000 },
    foodName: { type: String, trim: true, minLength: 1, maxLength: 50, required: true, }
  },
  { timestamps: true }
);

export default mongoose.model(
  "CalorieEntry",
  calorieEntrySchema,
  "CalorieEntries"
);
