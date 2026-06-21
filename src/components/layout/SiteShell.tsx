"use client";

import { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SearchOverlay } from "./SearchOverlay";

interface SiteShellProps {
  children: React.ReactNode;
  transparentHeader?: boolean;
}

export function SiteShell({ children, transparentHeader = false }: SiteShellProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <Header onSearchOpen={() => setSearchOpen(true)} transparent={transparentHeader} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <main>{children}</main>
      <Footer />
    </>
  );
}
