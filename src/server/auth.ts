"use server";

import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcrypt";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface UserData {
  id: number;
  email: string;
  nickname: string;
}

// Configuration for token lifetime (in days)
const TOKEN_LIFETIME_DAYS = 30;

const secretKey = "secret";
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(
      new Date(Date.now() + 1000 * 60 * 60 * 24 * TOKEN_LIFETIME_DAYS) // 30 days from now
    )
    .sign(key);
}

export async function decrypt(input: string): Promise<any> {
  const { payload } = await jwtVerify(input, key, {
    algorithms: ["HS256"],
  });
  return payload;
}

export async function register(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const nickname = formData.get("nickname") as string;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const verification_token = crypto.randomBytes(4).toString("hex");
    await db.insert(users).values({
      email,
      password: hashedPassword,
      nickname: nickname,
      verification_token,
      is_verified: 0,
    });

    const verificationUrl = `${process.env.NEXT_PUBLIC_URL}/verify-email?token=${verification_token}`;

    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Verify Your Email",
      html: `
        <h1>Verify Your Email</h1>
        <p>Click the following link to verify your email:</p>
        <a href="${verificationUrl}">${verificationUrl}</a>
        <p>If you didn't request this, please ignore this email.</p>
      `,
    });

    if (error) {
      console.error("Error sending verification email:", error);
      return { error: "Failed to send verification email" };
    }

    return { message: "Registration successful. Please check your email to verify your account." };
  } catch (error: any) {
    if (error.message.includes("UNIQUE constraint failed: users.email")) {
      return { error: "Este correo electrónico ya está registrado." };
    }
    console.error("Register error:", error);
    return { error: "Ha ocurrido un error durante el registro. Por favor, inténtalo de nuevo." };
  }
}

export async function login(formData: FormData, redirectUrl: string | null) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    const user = await db.select().from(users).where(eq(users.email, email)).limit(1);

    if (user.length === 0) {
      console.log("User not found");
      return { error: "User not found" };
    }

    if (!user[0].is_verified) {
      console.log("Email not verified");
      return { error: "Please verify your email before logging in" };
    }

    const isPasswordValid = await bcrypt.compare(password, user[0].password);
    if (!isPasswordValid) {
      console.log("Incorrect password");
      return { error: "Incorrect password" };
    }

    const userForSession = {
      id: user[0].id,
      email: user[0].email,
      nickname: user[0].nickname,
    };

    const expires = new Date(Date.now() + 1000 * 60 * 60 * 24 * TOKEN_LIFETIME_DAYS);
    const session = await encrypt({ user: userForSession, expires });

    const cookieStore = await cookies();
    cookieStore.set("session", session, { expires, httpOnly: true });
  } catch (error: any) {
    console.error("Login error:", error);
    return { error: "An error occurred during login. Please try again." };
  }

  redirect(redirectUrl || "/home");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.set("session", "", { expires: new Date(0) });
}

export async function forgotPassword(formData: FormData) {
  const email = formData.get("email") as string;

  try {
    const reset_token = crypto.randomBytes(4).toString("hex");
    await db.update(users).set({ reset_token }).where(eq(users.email, email));

    const resetUrl = `${process.env.NEXT_PUBLIC_URL}/reset-password?token=${reset_token}`;

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Reset Your Password",
      html: `
        <h1>Reset Your Password</h1>
        <p>Click the following link to reset your password:</p>
        <a href="${resetUrl}">${resetUrl}</a>
        <p>If you didn't request this, please ignore this email.</p>
      `,
    });

    if (error) {
      console.error("Error sending email:", error);
      return { error: "Failed to send reset email" };
    }

    return { message: "Reset token generated and sent" };
  } catch (error) {
    console.error("Error generating reset token:", error);
    return { error: "Failed to generate reset token" };
  }
}

export async function resetPassword(formData: FormData, reset_token: string) {
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (password !== confirmPassword) {
    return { error: "Passwords do not match" };
  }

  try {
    const user = await db.select().from(users).where(eq(users.reset_token, reset_token)).limit(1);
    if (user.length === 0) {
      return { error: "Invalid reset token" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await db
      .update(users)
      .set({ password: hashedPassword, reset_token: null })
      .where(eq(users.id, user[0].id));

    return { message: "Password reset successfully" };
  } catch (error) {
    console.error("Error resetting password:", error);
    return { error: "Failed to reset password" };
  }
}

export async function getSession() {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("session")?.value;
    if (!sessionToken) {
      return null;
    }

    // Verify the session token and fetch user data
    // This is a placeholder - replace with your actual session verification logic
    const userData = await verifySessionToken(sessionToken);

    if (!userData) {
      return null;
    }

    return { user: userData };
  } catch (error) {
    console.error("Error getting session:", error);
    return null;
  }
}

async function verifySessionToken(token: string): Promise<UserData | null> {
  // Implement your session token verification logic here
  // Return user data if the token is valid, or null if it's not
  // For example:
  try {
    const payload = await decrypt(token);
    return payload.user as UserData;
  } catch (error) {
    console.error("Invalid session token:", error);
    return null;
  }
}

export async function updateSession(request: NextRequest) {
  const session = request.cookies.get("session")?.value;
  if (!session) return NextResponse.next();

  try {
    // Decrypt and verify the current session
    const parsed = await decrypt(session);
    
    // Check if the session is still valid
    if (!parsed.user || !parsed.expires) {
      // Invalid session, clear the cookie
      const response = NextResponse.next();
      response.cookies.set("session", "", { expires: new Date(0) });
      return response;
    }

    // Check if the session expires within the next 7 days
    // If so, refresh it to extend the lifetime
    const sevenDaysFromNow = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);
    const sessionExpiry = new Date(parsed.expires);
    
    if (sessionExpiry <= sevenDaysFromNow) {
      // Refresh the session by extending its expiration
      const newExpires = new Date(Date.now() + 1000 * 60 * 60 * 24 * TOKEN_LIFETIME_DAYS);
      const refreshedPayload = {
        user: parsed.user,
        expires: newExpires
      };
      
      const newSession = await encrypt(refreshedPayload);
      
      const response = NextResponse.next();
      response.cookies.set({
        name: "session",
        value: newSession,
        httpOnly: true,
        expires: newExpires,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
      });
      
      return response;
    }
    
    // Session is still valid and not close to expiring, continue normally
    return NextResponse.next();
  } catch (error) {
    console.error("Error updating session:", error);
    // If there's an error with the session, clear it
    const response = NextResponse.next();
    response.cookies.set("session", "", { expires: new Date(0) });
    return response;
  }
}

export async function verifyEmail(token: string) {
  try {
    const user = await db.select().from(users).where(eq(users.verification_token, token)).limit(1);
    if (user.length === 0) {
      return { error: "Invalid verification token" };
    }

    await db
      .update(users)
      .set({ is_verified: 1, verification_token: null })
      .where(eq(users.id, user[0].id));

    return { message: "Email verified successfully" };
  } catch (error) {
    console.error("Error verifying email:", error);
    return { error: "Failed to verify email" };
  }
}
