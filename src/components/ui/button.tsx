import { ReactNode } from "react";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  weight: "600",
  subsets: ["latin"],
});

export default function Button({ children }: { children: ReactNode }) {
  return (
    <button
      className={`bg-[#2E68FD] rounded-full py-3 px-6 cursor-pointer text-white font-semibold ${outfit.className} hover:bg-[#2e69fdcb] transition-all ease-in-out duration-200 relative`}
    >
      {children}
    </button>
  );
}
