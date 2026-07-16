import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <Link href="/chat" className="underline">Go to Chat</Link>
    </div>
  );
}
