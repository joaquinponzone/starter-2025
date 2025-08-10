export const metadata = {
  title: "App",
  description: "Starter app",
};

export default function ProtectedLayout({
  children,
}: Readonly<{
  children: any;
}>) {
  return <div className="container mx-auto mb-16 mt-8 max-w-3xl px-4">{children}</div>;
}
