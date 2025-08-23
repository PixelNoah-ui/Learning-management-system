import mongoose, { Model } from "mongoose";

const enrolmentCourseSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
  },
  course: {
    type: mongoose.Schema.ObjectId,
    ref: "Course",
  },
  enrolmentDate: {
    type: Date,
    default: Date.now(),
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
