import React from "react";
import { Title } from "./Text";
import Link from "next/link";
import Image from "next/image";
import { banner_1 } from "@/images/banner";

const HomeBanner = () => {
  return (
    <div className="py-16 md:py-0 bg-[#92cd28] rounded-lg px-10 lg:px-24 flex items-center justify-between">
      <div className="space-y-5">
        <Title >
          Grab Upto 40% Off <br />
          Selected Items
        </Title>
        <Link
          href={"/shop"}
          className="bg-shop_dark_green/80 text-white px-5 py-2 rounded-md text-sm font-semibold hover:text-white hover:bg-shop_dark_green hoverEffect"
        >
          Buy Now
        </Link>
      </div>
      <div>
        <Image
          src= {banner_1}
         
          alt="banner1"
          className="hidden md:inline-flex w-96"
        />
      </div>
    </div>
  );
};

export default HomeBanner;
