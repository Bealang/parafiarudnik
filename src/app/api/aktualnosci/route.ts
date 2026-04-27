import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "src/data/db.json");

function getDb() {
  const data = fs.readFileSync(DB_PATH, "utf8");
  return JSON.parse(data);
}

function saveDb(data: any) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export async function GET() {
  const db = getDb();
  return NextResponse.json(db.aktualnosci);
}

export async function POST(req: Request) {
  const db = getDb();
  const body = await req.json();
  const newItem = { id: Date.now().toString(), ...body };
  db.aktualnosci.unshift(newItem);
  saveDb(db);
  return NextResponse.json(newItem);
}

export async function PUT(req: Request) {
  const db = getDb();
  const body = await req.json();
  db.aktualnosci = db.aktualnosci.map((o: any) => (o.id === body.id ? body : o));
  saveDb(db);
  return NextResponse.json(body);
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const db = getDb();
  db.aktualnosci = db.aktualnosci.filter((o: any) => o.id !== id);
  saveDb(db);
  return NextResponse.json({ success: true });
}
