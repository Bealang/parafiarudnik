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

// GET /api/ogloszenia
export async function GET() {
  const db = readDb();
  return NextResponse.json(db.ogloszenia);
}

// POST /api/ogloszenia – create new
export async function POST(request: Request) {
  const body = await request.json();
  const db = readDb();
  const newItem = {
    id: Date.now().toString(),
    tytul: body.tytul,
    data: body.data,
    tresc: body.tresc,
  };
  db.ogloszenia.unshift(newItem);
  writeDb(db);
  return NextResponse.json(newItem, { status: 201 });
}

// PUT /api/ogloszenia – update
export async function PUT(request: Request) {
  const body = await request.json();
  const db = readDb();
  const idx = db.ogloszenia.findIndex((o: { id: string }) => o.id === body.id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  db.ogloszenia[idx] = { ...db.ogloszenia[idx], ...body };
  writeDb(db);
  return NextResponse.json(db.ogloszenia[idx]);
}

// DELETE /api/ogloszenia?id=xxx
export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const db = readDb();
  db.ogloszenia = db.ogloszenia.filter((o: { id: string }) => o.id !== id);
  writeDb(db);
  return NextResponse.json({ success: true });
}
