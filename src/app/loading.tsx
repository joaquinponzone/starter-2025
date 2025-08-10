import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function HomeScreen() {
  return (
    <div className="container mx-auto mt-8 flex min-h-screen items-center justify-center px-4">
      <Card className="grid h-[200px] w-[350px] place-items-center text-center">
        <div className="space-y-4">
          <Loader2 className="mx-auto size-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </Card>
    </div>
  );
}
