import { Show, SignInButton, SignOutButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "./ui/button";

export const Navigation = () => {
  return (
    <header className="flex h-12 shrink-0 items-center border-b border-border/50 px-4">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <span className="text-sm font-medium tracking-tight text-foreground">
          RAG Chatbot
        </span>

        <div className="flex items-center gap-1">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button variant="ghost" size="sm">Sign in</Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button size="sm">Sign up</Button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <SignOutButton>
              <Button variant="ghost" size="sm">Sign out</Button>
            </SignOutButton>
          </Show>
        </div>
      </div>
    </header>
  );
};
