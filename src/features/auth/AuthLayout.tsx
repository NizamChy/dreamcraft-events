import type { ReactNode } from "react";

export const AuthLayout = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="bg-mist px-5 py-10 md:py-16">
    <div className="mx-auto w-full max-w-md rounded-[0_3rem_0_3rem] bg-white p-6 sm:p-10">
      <h1 className="mb-6 text-3xl font-bold">{title}</h1>
      {children}
    </div>
  </div>
);
