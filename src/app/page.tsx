import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { getSession } from "@/server/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function HomeScreen() {
  const session = await getSession();
  if (session) return redirect("/home");

  return (
    <div className=" container mx-auto mt-8 flex min-h-screen items-center justify-center  px-4 ">
      <Card className="w-[350px] text-center">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">Starter App</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button asChild className="w-full" variant="default">
            <Link href="/login">Iniciar Sesión</Link>
          </Button>
          <Button asChild className="w-full" variant="outline">
            <Link href="/register">Registrarse</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
