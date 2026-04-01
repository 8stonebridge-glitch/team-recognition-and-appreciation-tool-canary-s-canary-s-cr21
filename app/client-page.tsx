"use client";

export const dynamic = "force-dynamic";
import { useAuth } from "@clerk/nextjs";
import { Button, Card, CardContent, CardHeader } from "@aes/ui";

export default function DashboardPage() {
  const { orgId, userId, isLoaded } = useAuth();
  if (!isLoaded) return null;

  const features = [
    {
      name: "Create Shoutout",
      description: "Allows organization members to create shoutouts for colleagues.",
      route: "/create-shoutout",
    },
    {
      name: "List Shoutouts",
      description: "Displays a list of shoutouts within the organization.",
      route: "/list-shoutouts",
    },
    {
      name: "Manage Application",
      description: "Allows administrators to manage application settings and permissions.",
      route: "/manage-application",
    },
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Welcome to the Team Recognition and Appreciation Tool</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feature) => (
          <Card key={feature.name}>
            <CardHeader>
              <h2 className="text-xl font-semibold">{feature.name}</h2>
            </CardHeader>
            <CardContent>
              <p>{feature.description}</p>
              <Button as="a" href={feature.route} className="mt-2">
                Go to {feature.name}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
