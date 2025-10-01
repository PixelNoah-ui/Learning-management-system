import mongoose, { Model, Types } from "mongoose";

const userSchema = new mongoose.Schema(
  {
    first_name: { type: String, trim: true },
    last_name: { type: String, trim: true },
    email: {
      type: String,
      unique: true,
      required: [true, "Email is required"],
      lowercase: true,
    },
    profileImage: {
      type: String,
      default:
        "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png",
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

type UserSchemaType = mongoose.InferSchemaType<typeof userSchema>;

export type Iuser = UserSchemaType & { _id: Types.ObjectId };
const User: Model<Iuser> = mongoose.model<Iuser>("User", userSchema);
export default User;
