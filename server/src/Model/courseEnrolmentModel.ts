import mongoose, { Model } from "mongoose";

const enrolmentCourseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
  },
  course: {
    type: mongoose.Schema.ObjectId,
    ref: "Course",
  },
  price: {
    type: Number,
    required: [true, "Course price is required"],
  },
  tx_ref: String,
  enrolmentDate: {
    type: Date,
    default: Date.now(),
  },
  status: {
    type: String,
    default: "pending",
  },
});

type IenrolmentCourseSchema = mongoose.InferSchemaType<
  typeof enrolmentCourseSchema
>;
const EnrolmentCourse: Model<IenrolmentCourseSchema> =
  mongoose.model<IenrolmentCourseSchema>(
    "EnrolmentCourse",
    enrolmentCourseSchema
  );
export default EnrolmentCourse;
