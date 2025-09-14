import React from "react";
import Image from "next/image";
import { Loader2 } from "lucide-react";

const Loading = () => {
  return (
    <main className="h-[86vh]  space-y-2 flex flex-col justify-center items-center animate-pulse">
      <Loader2 className="animate-spin size-12 text-center text-primary" />
      <div className="flex items-center text-3xl gap-3 mb-2">
        <Image src="/logo.svg" width={30} height={30} alt="Logo Icon" />
        Avinto Kanban
      </div>
    </main>
  );
};

export default Loading;
