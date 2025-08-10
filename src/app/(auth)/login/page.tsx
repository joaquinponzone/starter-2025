import LoginForm from "@/components/login/login-form";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession } from "@/server/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function LoginScreen() {
  const session = await getSession();
  if (session) {
    return redirect("/home");
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-secondary/20 to-gray-200 dark:to-primary/10">
      <Card className="w-[350px] shadow-2xl">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">Iniciar Sesión</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <LoginForm />
        </CardContent>
        <CardFooter>
          <div className="flex w-full justify-between text-center text-sm">
            <Link href="/forgot-password" className="text-blue-500 hover:underline">
              ¿Olvidaste tu contraseña?
            </Link>
            <Link href="/register" className="text-blue-500 hover:underline">
              Registrarse
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
