import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models";

/**
 * POST /api/auth
 * Handles secure User Sign Up and Sign In using bcryptjs password hashing.
 */
export async function POST(request) {
  try {
    await connectDB();
    const { mode, name, email, password, role = "donor" } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (mode === "signup") {
      const existing = await User.findOne({ email: normalizedEmail });
      if (existing) {
        return NextResponse.json(
          { error: "An account with this email already exists." },
          { status: 409 }
        );
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const user = await User.create({
        name: name?.trim() || "Annapurna Member",
        email: normalizedEmail,
        passwordHash,
        role,
      });

      return NextResponse.json(
        {
          user: {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
          },
        },
        { status: 201 }
      );
    }

    // Sign In Flow
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (role && user.role !== role) {
      return NextResponse.json(
        {
          error: `This account is registered as ${user.role.toUpperCase()}. Please select ${user.role.toUpperCase()} to sign in.`,
        },
        { status: 403 }
      );
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}