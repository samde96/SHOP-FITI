import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href={"/"} className="inline-flex">
      <h2
        className={cn(
          "text-2xl text-green-900 tracking-wide uppercase font-black cursor-pointer hover:text-shop_light_green hoverEffect group font-sans",
          className
        )}
      >
        ShopFit<span className="text-shop_light_green  group-hover: hoverEffect">i</span>
      </h2>
    </Link>
  );
};

export default Logo;
