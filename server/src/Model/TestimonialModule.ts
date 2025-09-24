import mongoose, { Model } from "mongoose";

const TestimonialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    role: {
      type: String,
      required: [true, "Role is required"],
    },
    image: {
      type: String,
      default: "/admin.png",
    },
    text: {
      type: String,
      required: [true, "Message is required"],
      maxlength: [3000, "Testimonial is too long"],
    },
  },
  {
    timestamps: true,
  }
);

type Itestimonial = mongoose.InferSchemaType<typeof TestimonialSchema>;

const Testimonial: Model<Itestimonial> =
  mongoose.models.Testimonial ||
  mongoose.model<Itestimonial>("Testimonial", TestimonialSchema);

export default Testimonial;
