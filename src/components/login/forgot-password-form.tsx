"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useTransition } from "react";

export default function ForgotPasswordForm({
  action,
}: {
  action: (formData: FormData) => Promise<{ error?: string; success?: boolean }>;
}) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function onSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await action(formData);
      if (result.error) {
        setError(result.error);
      } else if (result.success) {
        setSuccess(true);
      }
    });
  }

  if (success) {
    return (
      <div className="text-center text-sm">
        <p>
          Se ha enviado un correo electrónico a tu dirección de correo electrónico con un enlace
          para restablecer tu contraseña. Revisa tu correo electrónico para continuar.
        </p>
      </div>
    );
  }

  return (
    <form action={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input name="email" id="email" type="email" required />
      </div>
      {error && <div className="mt-2 text-sm text-destructive">{error}</div>}
      <Button className="mt-4 w-full" type="submit" disabled={isPending}>
        {isPending ? "Enviando..." : "Solicitar recuperación"}
      </Button>
    </form>
  );
}
