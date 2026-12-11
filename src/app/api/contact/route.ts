import { NextRequest, NextResponse } from "next/server";
import { saveContactMessage } from "@/lib/cv-repository";
import type { ContactPayload } from "@/types/cv";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2 || !isValidEmail(email) || subject.length < 3 || message.length < 10) {
      return NextResponse.json(
        {
          error:
            "Por favor completa todos los campos correctamente (nombre, email válido, asunto y mensaje de al menos 10 caracteres).",
        },
        { status: 400 }
      );
    }

    const { storedInDatabase } = await saveContactMessage({
      name,
      email,
      subject,
      message,
    });

    return NextResponse.json(
      {
        ok: true,
        storedInDatabase,
        message: storedInDatabase
          ? "Mensaje recibido y guardado en PostgreSQL."
          : "Mensaje recibido correctamente (modo local sin base de datos conectada).",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "No se pudo procesar la solicitud de contacto." },
      { status: 400 }
    );
  }
}
