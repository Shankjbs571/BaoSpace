"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function AuthStatus() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;

  if (session) {
    return (
      <div className="absolute top-4 right-4 flex items-center gap-4">
        <p>Signed in as {session.user?.email}</p>
        <button onClick={() => signOut()} className="px-4 py-2 bg-red-600 text-white rounded">Sign Out</button>
      </div>
    );
  }

  return (
    <div className="absolute top-4 right-4 flex items-center gap-4">
      <Link href="/auth/signin" className="px-4 py-2 bg-blue-600 text-white rounded">Sign In</Link>
      <Link href="/auth/signup" className="px-4 py-2 bg-gray-600 text-white rounded">Sign Up</Link>
    </div>
  );
}
