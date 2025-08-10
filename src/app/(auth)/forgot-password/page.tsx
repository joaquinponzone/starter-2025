import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { forgotPassword } from "@/server/auth";
import ForgotPasswordForm from "@/components/login/forgot-password-form";

export default function ForgotPasswordScreen() {
  async function handleForgotPassword(formData: FormData) {
    "use server";
    const result = await forgotPassword(formData);
    if (result.error) {
      return { error: result.error };
    }
    return { success: true };
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-secondary/20 to-gray-200 dark:to-primary/10">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">Recuperar Contraseña</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ForgotPasswordForm action={handleForgotPassword} />
          <div className="text-center text-sm">
            <a href="/login" className="text-blue-500 hover:underline">
              Volver al Inicio de Sesión
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
