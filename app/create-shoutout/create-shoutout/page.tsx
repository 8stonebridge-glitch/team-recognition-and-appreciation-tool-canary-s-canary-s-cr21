// Server component — prevents Next.js static prerendering.
// All hooks and providers live in the client component.
export const dynamic = "force-dynamic";

import CreateShoutoutCreateShoutoutPage from "./client-page";

export default function Page() {
  return <CreateShoutoutCreateShoutoutPage />;
}
