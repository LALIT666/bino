"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const pathname = usePathname();

  const user = null;
  const checking = false;

  return (
    <header>
      <nav>
        <Link href="/">Exchange</Link>
        <br />
        <Link href="/">Home {pathname === "/" ? "(current)" : ""}</Link>
        <br />
        <Link href="/stocks">
          Stocks{pathname === "/stocks" ? "(current)" : ""}
        </Link>
        <br />

        <div>
          {checking ? (
            <span>Checking session...</span>
          ) : user ? (
            <>
              <Link href="/profile">Profile</Link>
              <button>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <br />
              <Link href="/signup">Signup</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
