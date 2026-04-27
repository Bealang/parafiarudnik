import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "src/data/db.json");

function readDb() {
  return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
}

function writeDb(data: unknown) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
  const db = readDb();
  return NextResponse.json(db.intencje);
}

export async function POST(request: Request) {
  const body = await request.json();
  const db = readDb();
  const newItem = {
    id: Date.now().toString(),
    tydzien: body.tydzien,
    tresc: body.tresc ?? "",
  };
  db.intencje.unshift(newItem);
  writeDb(db);
  return NextResponse.json(newItem, { status: 201 });
}

export async function PUT(request: Request) {
  const body = await request.json();
  const db = readDb();
  const idx = db.intencje.findIndex((i: { id: string }) => i.id === body.id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  db.intencje[idx] = { ...db.intencje[idx], ...body };
  writeDb(db);
  return NextResponse.json(db.intencje[idx]);
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const db = readDb();
  db.intencje = db.intencje.filter((i: { id: string }) => i.id !== id);
  writeDb(db);
  return NextResponse.json({ success: true });
}
