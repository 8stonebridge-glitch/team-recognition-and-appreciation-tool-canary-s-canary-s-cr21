"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, LayoutDashboard, PlusCircle, List, Settings } from "lucide-react";
import { Card, CardContent, CardHeader } from "@aes/ui";

export function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Dashboard", icon: <Home /> },
    { href: "/create-shoutout", label: "Create Shoutout", icon: <PlusCircle /> },
    { href: "/list-shoutouts", label: "List Shoutouts", icon: <List /> },
    { href: "/manage-application", label: "Manage Application", icon: <Settings /> },
  ];

  return (
    <Card className="w-64 min-h-screen bg-gray-950 text-white">
      <CardHeader>
        <h1 className="text-xl font-bold">Team Recognition</h1>
      </CardHeader>
      <CardContent>
        <nav>
          <ul>
            {links.map(({ href, label, icon }) => (
              <li key={href} className={pathname === href ? "bg-gray-800" : ""}>
                <Link href={href} className="flex items-center p-4">
                  {icon}
                  <span className="ml-3">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </CardContent>
    </Card>
  );
}
