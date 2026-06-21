"use client";

import { useEffect } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <SiteShell>
      <Container className="flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
        <p className="editorial-kicker mb-4">Something went awry</p>
        <h1 className="editorial-h1 text-ivory">An unexpected interruption.</h1>
        <p className="editorial-body-lg mt-6 max-w-md text-ivory/60">
          Please try again — or return to calmer waters.
        </p>
        <div className="mt-10 flex gap-4">
          <Button onClick={reset} variant="primary">
            Try Again
          </Button>
          <Button href="/" variant="secondary">
            Return Home
          </Button>
        </div>
      </Container>
    </SiteShell>
  );
}
