"use client";

import { Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { useFormStatus } from "react-dom";

export default function LoginButton({ children, ...props }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();

  return (
    <Button {...props} type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mx-auto size-8 animate-spin text-primary" /> : children}
    </Button>
  );
}
