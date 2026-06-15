import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course"
    },

    amount: Number,

    paymentId: String,

    orderId: String,

    status: String
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Payment",
  paymentSchema
);
