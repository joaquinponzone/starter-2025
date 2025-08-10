"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { resetPassword } from "@/server/auth";
import { useState, use } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="mt-4 w-full" disabled={pending}>
      {pending ? "Restableciendo..." : "Restablecer Contraseña"}
    </Button>
  );
}

export default function ResetPasswordScreen({ searchParams }: { searchParams: Promise<{ token: string }> }) {
  const { token } = use(searchParams);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  async function handleResetPassword(formData: FormData) {
    const result = token && (await resetPassword(formData, token));
    if (result && result.error) {
      setError(result.error);
    } else if (result && result.message) {
      setMessage(result.message);
      setTimeout(() => router.push("/login"), 3000);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-secondary/20 to-gray-200  dark:to-primary/10">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">Restablecer Contraseña</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <form action={handleResetPassword} className="grid gap-2">
            <div className="grid gap-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input name="password" id="password" type="password" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
              <Input name="confirmPassword" id="confirmPassword" type="password" required />
            </div>
            {error && <div className="text-sm text-destructive">{error}</div>}
            {message && <div className="text-sm text-primary">{message}</div>}
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
