"use client";
import { useState } from "react";
import { useAuthActions } from "@convex-dev/auth/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Image from "next/image";
import Loading from "@/app/loading";

export default function AuthPage() {
  const { signIn } = useAuthActions();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      setError(null);
      await signIn("google", { redirectTo: "/" });
    } catch (err: unknown) {
      setIsLoading(false);

      if (err instanceof Error && err.message?.includes("Access denied")) {
        setError(
          "Access denied. You are not authorized to use this application. Please contact an administrator."
        );
      } else {
        setError("Login failed. Please try again.");
      }
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <section className="flex-1 flex items-center justify-center px-4 py-16 min-h-[86vh] flex-col">
      <div className="max-w-md w-full space-y-8 text-center">
        <Card className="w-full">
          <CardContent className="p-6">
            <div className="space-y-4">
              <h1 className="text-4xl tracking-tight text-center flex items-center justify-center gap-2">
                <Image src="/logo.svg" width={30} height={30} alt="Logo Icon" />
                Avinto Kanban
              </h1>
              <p className="text-muted-foreground text-lg text-pretty mb-10">
                Sign in to your account to continue
              </p>
            </div>

            {error && (
              <Alert className="mb-4 border-red-200 bg-red-50">
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <Button
              onClick={handleGoogleLogin}
              className="w-full flex gap-4 justify-center items-center h-12 text-base font-medium bg-core-blue text-white cursor-pointer hover:bg-core-blue-900"
              size="lg"
              disabled={isLoading}
            >
              <Image
                src="/google.png"
                alt="Google logo"
                width={25}
                height={25}
              />
              <p className="mt-[1]">Sign in with Google</p>
            </Button>

            <p className="text-xs text-muted-foreground mt-4">
              Only authorized users can access this application.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
