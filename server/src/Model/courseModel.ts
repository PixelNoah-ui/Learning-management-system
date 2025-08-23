import mongoose, { Model } from "mongoose";

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Course title is required"],
    trim: true,
    minLength: [5, "Title must be at least 5 characters long"],
    maxLength: [100, "Title can't exceed 100 characters"],
  },
  slug: {
    type: String,
    required: [true, "Course slug is required"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug can only contain lowercase letters, numbers, and hyphens",
    ],
  },
  description: {
    type: String,
    required: [true, "Course description is required"],
    tr1m: true,
    minLength: [50, "Description must be at least 50 characters long"],
    maxLength: [2400, " Description can't exceed 2400 characters"],
  },
  language: {
    type: String,
    required: [true, "Course language is required"],
    trim: true,
    enum: ["English", "Amharic", "Oromic"],
  },
  isPopular: { type: Boolean, default: false },
  coverImage: {
    type: String,
    required: [true, "Course cover image is required"],
  },
  price: {
    type: Number,
    required: [true, "Course price is required"],
    min: [0, "Price can't be negative"],
    max: [10000, "Price can't exceed 10000"],
  },
  level: {
    label: {
      type: String,
      required: [true, "Course level is required"],
      enum: ["Beginner", "Intermediate", "Advanced", "Beginner to Advanced"],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, "Course level slug is required"],
      enum: ["beginner", "intermediate", "advanced", "beginner-to-advanced"],
      trim: true,
      match: [
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug can only contain lowercase letters, numbers, and hyphens",
      ],
    },
  },
  category: {
    label: {
      type: String,
      required: [true, "Course category is required"],
      enum: [
        "Web Development",
        "UI/UX Design",
        "Mobile Development",
        "Data Science",
        "Machine Learning",
        "Artificial Intelligence",
        "Cloud Computing",
      ],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, "Course category slug is required"],
      enum: [
        "web-development",
        "ui/ux-design",
        "mobile-development",
        "data-science",
        "machine-learning",
        "artificial-intelligence",
        "cloud-computing",
      ],
      trim: true,
      match: [
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug can only contain lowercase letters, numbers, and hyphens",
      ],
    },
  },
  instructor: {
    name: {
      type: String,
      required: [true, "Instructor name is required"],
    },
    bio: String,
    profileImages: {
      type: String,
      default:
        "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png",
    },
    channelUerl: String,
    socialMedia: {
      linkedin: String,
      twitter: String,
      facebook: String,
      instagram: String,
    },
  },
  whatYouWillLearn: {
    type: [String],
    required: [true, "Learning outcomes are required"],
    validate: {
      validator: function (arr: string[]) {
        return arr.length > 0;
      },
      message: "At least one learning outcome is required",
    },
  },
  videoDetails: { duration: String, published: String, views: String },
  requirements: {
    tyep: [String],
    required: [true, "Course requirements are required"],
    validate: {
      validator: function (arr: string[]) {
        return arr.length > 0;
      },
      message: "At least one requirement is required",
    },
  },
});

type Icourse = mongoose.InferSchemaType<typeof courseSchema>;
const Course: Model<Icourse> = mongoose.model<Icourse>("Course", courseSchema);
export default Course;
