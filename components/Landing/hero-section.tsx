"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

interface HeroSectionProps {
  onClickLoginHandler: () => void;
}

export function HeroSection({ onClickLoginHandler }: HeroSectionProps) {
  const handleGoogleLogin = () => {
    onClickLoginHandler();
  };

  return (
    <section className="flex-1 flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full space-y-8 text-center">
        <Card className="w-full">
          <CardContent className="p-6">
            <div className="space-y-4">
              <h1 className="text-4xl  tracking-tight  text-center flex items-center justify-center gap-2">
                <Image src="/logo.svg" width={30} height={30} alt="Logo Icon" />
                Avinto PM
              </h1>
              <p className="text-muted-foreground text-lg text-pretty mb-10">
                Sign in to your account to continue
              </p>
            </div>
            <Button
              onClick={handleGoogleLogin}
              className="w-full flex gap-4 justify-center items-center h-12 text-base font-medium bg-core-blue text-white cursor-pointer hover:bg-core-blue-900"
              size="lg"
            >
              <Image
                src="/google.png"
                alt="Google logo"
                width={25}
                height={25}
              />
              <p className="mt-[1]">Sign in with Google</p>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
