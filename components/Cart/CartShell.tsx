"use client";

import { useEffect, useState } from "react";
import FloatingCartButton from "./FloatingCartButton";
import CartDrawer from "./CartDrawer";

export default function CartShell() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleOpen() { setOpen(true); }
    window.addEventListener("dwmtf:open-cart", handleOpen);
    return () => window.removeEventListener("dwmtf:open-cart", handleOpen);
  }, []);

  return (
    <>
      <FloatingCartButton onOpen={() => setOpen(true)} />
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
