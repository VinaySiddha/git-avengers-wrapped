import { isFirebaseConfigured } from "@/lib/firebase/config";

export async function GET() {
  return Response.json({
    ok: true,
    service: "git-wrapped-web",
    backend: "firebase",
    firebaseConfigured: isFirebaseConfigured,
  });
}
