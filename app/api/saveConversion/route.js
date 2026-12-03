import { NextResponse } from "next/server";
import { db } from "@/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export async function POST(req) {
  try {
    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const { uid, sourceLang, targetLang, inputCode, outputCode } = body;

    if (!uid) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    if (!sourceLang || !targetLang || !inputCode || !outputCode) {
      return NextResponse.json(
        { error: "Missing required conversion fields." },
        { status: 400 }
      );
    }

    if (!db) {
      return NextResponse.json(
        { error: "Firebase is not configured." },
        { status: 503 }
      );
    }

    const docRef = await addDoc(collection(db, "conversions"), {
      uid,
      sourceLang,
      targetLang,
      original: inputCode,
      converted: outputCode,
      createdAt: serverTimestamp(),
    });

    return NextResponse.json({ success: true, id: docRef.id }, { status: 200 });
  } catch (error) {
    console.error("Save error:", error);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
