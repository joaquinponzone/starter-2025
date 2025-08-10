import { getSession, logout } from "@/server/auth";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const session = await getSession();
  if (!session) redirect("/");

  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Welcome</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-3">
          <p className="text-sm text-muted-foreground">You are logged in as {session.user.email}</p>
          <form
            action={async () => {
              "use server";
              await logout();
              redirect("/");
            }}
          >
            <Button type="submit" variant="destructive">Logout</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
