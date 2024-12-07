import { Button } from "@/components/ui/button";
import { SignOutButton, UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="p-4">
      <Button size="default" variant="destructive">
        Click me
      </Button>
      <UserButton />
    </div>
  );
}
