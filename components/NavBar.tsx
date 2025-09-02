import React from "react";
import Container from "./Container";
import Logo from "./Logo";
import NavbarMenu from "./NavbarMenu";
import SearchBar from "./ui/SearchBar";
import CartIcon from "./ui/CartIcon";
import FavoriteIcon from "./ui/FavoriteIcon";
import Login from "./ui/Login";
import MobileMenu from "./ui/MobileMenu";
import { currentUser } from "@clerk/nextjs/server";
import { ClerkLoaded, SignedIn, UserButton } from "@clerk/nextjs";


const NavBar = async() => {
   const user = await currentUser();
    

  return (
    <header className="bg-white py-5 ">
      <Container className="flex items-center justify-between text-lightColor">
        <div className="w-auto md:w-1/3 flex items-center gap-2.5 justify-start md:gap-0 ">
          <MobileMenu />
          <Logo />
        </div>
        <NavbarMenu />
        <div className="w-auto md:w-1/3 flex items-center justify-end gap-5">
          <SearchBar />
          <CartIcon />
          <FavoriteIcon />
         <ClerkLoaded>
          <SignedIn>
            <UserButton />
          </SignedIn>
       {!user && <Login />}
         </ClerkLoaded>
        </div>
      </Container>
    </header>
  );
};

export default NavBar;
