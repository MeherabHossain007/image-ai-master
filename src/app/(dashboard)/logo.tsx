import Link from "next/link";
import Image from "next/image";
import { Space_Grotesk } from "next/font/google";

import { cn } from "@/lib/utils";

const font = Space_Grotesk({
  weight: ["700"],
  subsets: ["latin"],
});

export const Logo = () => {
  return (
    <Link href="/">
      <div
        className="flex items-center gap-x-3 hover:opacity-90 transition h-[72px] px-6 border-b"
        style={{ borderColor: "rgba(255,255,255,0.1)" }}
      >
        <div
          className="size-10 relative rounded-lg flex items-center justify-center"
          style={{ backgroundColor: "white" }}
        >
          <div className="size-6 relative">
            <Image src="/logo.svg" alt="Posh Print" fill />
          </div>
        </div>
        <h1 className={cn(font.className, "text-xl font-bold text-white")}>
          Posh Print
        </h1>
      </div>
    </Link>
  );
};
