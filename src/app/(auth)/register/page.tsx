import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { getSession } from "@/server/auth";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/login/register-form";

export const dynamic = "force-dynamic";

export default async function RegisterScreen() {
  const session = await getSession();
  if (session) {
    return redirect("/home");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-secondary/20 to-gray-200 dark:to-primary/10">
      <Card className="w-[350px] shadow-2xl">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">Registro</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RegisterForm />
          <div className="text-center text-sm">
            <Link href="/login" className="text-blue-500 hover:underline">
              ¿Ya tienes una cuenta? Inicia Sesión
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
