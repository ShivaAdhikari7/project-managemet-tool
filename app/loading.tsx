import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
export default function NotFound() {
  return (
    <main className="h-screen w-screen space-y-2 flex flex-col justify-center items-center">
      <div className="p-6 rounded-lg flex flex-col items-center gap-2">
        <div className="flex items-center text-3xl gap-3 mb-2">
          <Image src="/logo.svg" width={30} height={30} alt="Logo Icon" />
          Avinto PM
        </div>
        <p className="text-sm font-light">Could not find requested resource</p>
        <p className="text-9xl text-primary/10 text-center">404</p>
        <h2 className="text-3xl font-medium text-primary/10 text-center">
          Page Not Found
        </h2>
        <Link
          className="text-lg text-primary font-light px-4 py-2 bg-accent rounded-lg w-full mt-12 flex justify-center items-center gap-4"
          href="/"
        >
          <ArrowLeft className="size-6" />
          Return Home
        </Link>
      </div>
    </main>
  );
}
