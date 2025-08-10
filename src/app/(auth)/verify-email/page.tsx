"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { verifyEmail } from "@/server/auth";
import { useState, use } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="mt-4 w-full" disabled={pending}>
      {pending ? "Verificando..." : "Confirmar Email"}
    </Button>
  );
}

export default function VerifyEmailScreen({ searchParams }: { searchParams: Promise<{ token: string }> }) {
  const { token } = use(searchParams);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const [message, setMessage] = useState<string | null>(null);

  async function handleVerifyEmail() {
    const result = token && (await verifyEmail(token));
    if (result && result.error) {
      setError(result.error);
    } else if (result && result.message) {
      setMessage(result.message ?? null);
      setTimeout(() => router.push("/login"), 3000);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-secondary/20 to-gray-200 dark:to-primary/10">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">Verificar Email</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {message ? (
            <p className="text-center text-primary">{message}</p>
          ) : (
            <form action={handleVerifyEmail} className="grid gap-2">
              {error && <div className="text-sm text-destructive">{error}</div>}
              <SubmitButton />
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
