import mongoose, { Model } from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Lesson title is required"],
    trim: true,
    minLength: [5, "Title must be at least 5 characters long"],
    maxLength: [300, "Title can't exceed 300 characters"],
  },
  lessonUrl: {
    type: String,
    required: [true, "Lesson URL is required"],
    match: [/^https?:\/\/.+/, "Please enter a valid URL"],
  },
  duration: {
    type: Number,
    required: [true, "Lesson duration is required"],
    min: [1, "Duration must be at least 1 minute"],
  },
});

const moduleSchema = new mongoose.Schema({
  sectionTitle: {
    type: String,
    required: [true, "Section title is required"],
    minLength: [5, "Title must be at least 5 characters long"],
    maxLength: [300, "Title can't exceed 300 characters"],
  },
  lessons: {
    type: [lessonSchema],
    required: [true, "At least one lesson is required"],
    validate: {
      validator: function (arr: unknown[]) {
        return arr.length > 0;
      },
      message: "At least one lesson is required",
    },
  },
});

const courseContentSchema = new mongoose.Schema({
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
  },
  modules: {
    type: [moduleSchema],
    required: [true, "At least one module is required"],
    validate: {
      validator: function (arr: unknown[]) {
        return arr.length > 0;
      },
      message: "At least one module is required",
    },
  },
});

type IcourseModule = mongoose.InferSchemaType<typeof courseContentSchema>;
const CourseModule: Model<IcourseModule> = mongoose.model<IcourseModule>(
  "CourseModule",
  courseContentSchema
);

export default CourseModule;
