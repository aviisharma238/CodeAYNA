import { NextResponse } from "next/server";
import { db } from "@/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req) {
  try {
    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const { type = "contact", name = "", email = "", message = "" } = body;

    if (!EMAIL_RE.test(String(email).trim())) {
      return NextResponse.json(
        { error: "A valid email address is required." },
        { status: 400 }
      );
    }

    if (type === "contact" && (!String(name).trim() || !String(message).trim())) {
      return NextResponse.json(
        { error: "Name and message are required." },
        { status: 400 }
      );
    }

    if (db) {
      await addDoc(collection(db, type === "newsletter" ? "newsletter" : "contacts"), {
        type,
        name: String(name).trim().slice(0, 120),
        email: String(email).trim().slice(0, 160),
        message: String(message).trim().slice(0, 2000),
        createdAt: serverTimestamp(),
      });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Failed to submit request." },
      { status: 500 }
    );
  }
}
