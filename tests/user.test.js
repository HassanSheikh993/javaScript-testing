import { User } from "../src/user.js";
import mongoose from "mongoose";
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;
beforeAll(async()=>{
     mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
})

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("User Model Test", () => {
  it("should create & save a user successfully", async () => {
    const user = new User({ name: "Hassan", email: "hassan@test.com" });
    const savedUser = await user.save();

    // Assertions
    expect(savedUser._id).toBeDefined();
    expect(savedUser.name).toBe("Hassan");
    expect(savedUser.email).toBe("hassan@test.com");
  });

  it("should retrieve a user by email", async () => {
    const foundUser = await User.findOne({ email: "hassan@test.com" });
    expect(foundUser.name).toBe("Hassan");
  });
});