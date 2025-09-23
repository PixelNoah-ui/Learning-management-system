import mongoose, { Model } from "mongoose";

export const instructorShema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "instructor name is required"],
  },
  bio: {
    type: String,
    required: [true, "Instructor bio is required"],
  },
  profileImage: {
    type: String,
    required: [true, "Instructor profileImage is required"],
  },
  specialty: {
    type: String,
    required: [true, "Instructor specialty is required"],
  },
  socialMedia: {
    facebook: String,
    twitter: String,
    linkedin: String,
  },
});

type Iinstructor = mongoose.InferSchemaType<typeof instructorShema>;

const Instructor: Model<Iinstructor> = mongoose.model<Iinstructor>(
  "Instructor",
  instructorShema
);

export default Instructor;
