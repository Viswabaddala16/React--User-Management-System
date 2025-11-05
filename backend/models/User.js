// Purpose: Define the "users" collection shape.

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    dob:  { type: Date,   required: true },           // Date of birth
    email:{ type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true }        // Will store hashed password (never plain text)
  },
  { timestamps: true } // createdAt, updatedAt
);

export default mongoose.model("User", userSchema);
