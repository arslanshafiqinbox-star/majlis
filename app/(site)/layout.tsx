import SiteFooter from "@/components/SiteFooter";
import TopBar from "@/components/TopBar";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <TopBar />
      <div className="flex-1">
        {children}
        <SiteFooter />
      </div>
    </div>
  );
}
