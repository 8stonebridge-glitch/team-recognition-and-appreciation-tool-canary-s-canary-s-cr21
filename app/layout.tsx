import { ClerkProvider } from "@clerk/nextjs";
import { ConvexClientProvider } from "./convex-provider";
import { Sidebar } from "@/components/sidebar";
import "./globals.css";

export const metadata = {
  title: "Team Recognition and Appreciation Tool",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <ConvexClientProvider>
        <div className="flex">
          <Sidebar />
          <main className="flex-1">
            {children}
          </main>
        </div>
      </ConvexClientProvider>
    </ClerkProvider>
  );
}
