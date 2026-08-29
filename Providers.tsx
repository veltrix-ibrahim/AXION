"use client";

import { ReactNode, useState } from "react";
import Loader from "./Loader";
import CustomCursor from "./CustomCursor";
import Nav from "./Nav";
import Footer from "./Footer";

export default function Providers({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Loader onDone={() => setLoaded(true)} />
      <CustomCursor />
      <Nav />
      <div style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.6s ease" }}>{children}</div>
      <Footer />
    </>
  );
}
