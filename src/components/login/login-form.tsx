"use client";

import { login } from "@/server/auth";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { useState } from "react";
import LoginButton from "./login-button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useSearchParams } from "next/navigation";

export default function LoginForm() {
  const params = useSearchParams();
  const redirectUrl = params.get("plantId") ? `/plant/${params.get("plantId")}` : null;
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      action={async (formData) => {
        const result = await login(formData, redirectUrl);
        if (result?.error) {
          setError(result.error);
        }
      }}
      className="space-y-4"
    >
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Contraseña</Label>
        <Input id="password" name="password" type="password" required />
      </div>
      <div className="grid place-items-center gap-2 space-y-2">
        <LoginButton>Ingresar</LoginButton>
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </div>
    </form>
  );
}
