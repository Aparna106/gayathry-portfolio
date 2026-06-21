import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";

export default function NotFound() {
  return (
    <SiteShell>
      <Container className="flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
        <p className="editorial-kicker mb-4">404</p>
        <h1 className="editorial-h1 text-ivory">This page has wandered off.</h1>
        <p className="editorial-body-lg mt-6 max-w-md text-ivory/60">
          The path you sought doesn&apos;t exist — but there is plenty worth reading elsewhere.
        </p>
        <div className="mt-10">
          <Button href="/" variant="primary">
            Return Home
          </Button>
        </div>
      </Container>
    </SiteShell>
  );
}
