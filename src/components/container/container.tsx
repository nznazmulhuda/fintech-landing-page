import { ReactNode } from "react";

export default function Container({ children }: { children: ReactNode }) {
  return (
    <section className="max-w-[1170px] mx-auto px-5 md:px-3 lg:px-0">
      {children}
    </section>
  );
}
