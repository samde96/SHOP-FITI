import { SignInButton } from "@clerk/nextjs";
import React from "react";

const Login = () => {
  return (
    <SignInButton mode='modal'>
      <button className="text-sm font-semibold hover:text-green-500 text-darkColor hover:cursor-pointer">
        Login
      </button>
    </SignInButton>
  );
};

export default Login;
