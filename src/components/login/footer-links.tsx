import Link from "next/link";
import { useFormStatus } from "react-dom";
import { Skeleton } from "../ui/skeleton";

export default function FooterLinks() {
  const { pending } = useFormStatus();

  return (
    <>
      {pending ? (
        <Skeleton className="h-4 w-[1/3]" />
      ) : (
        <Link href="/forgot-password" className="text-blue-500 hover:underline">
          ¿Olvidaste tu contraseña?
        </Link>
      )}
      {pending ? (
        <Skeleton className="h-4 w-[1/3]" />
      ) : (
        <Link href="/register" className="text-blue-500 hover:underline">
          Registrarse
        </Link>
      )}
    </>
  );
}
