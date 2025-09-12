import mongoose, { Model } from "mongoose";

const AccountSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
  },
  provider: {
    type: String,
    enum: ["google", "github"],
  },
  providerAccountId: String,
});

export type IAccount = mongoose.InferSchemaType<typeof AccountSchema>;
const Account: Model<IAccount> = mongoose.model<IAccount>(
  "Account",
  AccountSchema
);

export default Account;
