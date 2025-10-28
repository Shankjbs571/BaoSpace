import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const { email, password, name } = await req.json();

  const client = await clientPromise;
  const usersCollection = client.db().collection("users");

  const existingUser = await usersCollection.findOne({ email });
  if (existingUser) return NextResponse.json({ error: "User already exists" }, { status: 400 });

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await usersCollection.insertOne({
    email,
    password: hashedPassword,
    name,
    createdAt: new Date(),
  });

  return NextResponse.json({ message: "User created", userId: newUser.insertedId });
}
