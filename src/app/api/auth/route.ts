import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { serialize } from "cookie";

const ADMIN_HASH = "$2b$10$SM7yWC088Ji5qYPgQ/f2KeTNN46edCYY/ZlfVqKdr0k5cPX.xyage";

export async function POST(req: Request) {
  const { password } = await req.json();

  if (!password) {
    return NextResponse.json({ error: "Brak hasła" }, { status: 400 });
  }

  const isValid = await bcrypt.compare(password, ADMIN_HASH);

  if (!isValid) {
    return NextResponse.json({ error: "Nieprawidłowe hasło" }, { status: 401 });
  }

  const cookie = serialize("admin_auth", "true", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
  });

  const response = NextResponse.json({ success: true });
  response.headers.set("Set-Cookie", cookie);

  return response;
}

export async function GET(req: Request) {
  const cookies = req.headers.get("cookie") || "";
  const isAuth = cookies.includes("admin_auth=true");
  return NextResponse.json({ authenticated: isAuth });
}

export async function DELETE() {
  const cookie = serialize("admin_auth", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: new Date(0),
    path: "/",
  });
  const response = NextResponse.json({ success: true });
  response.headers.set("Set-Cookie", cookie);
  return response;
}
