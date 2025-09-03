"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button/Button";

const LoginPage = () => {
  const router = useRouter();

  return (
    <div className="flex flex-col md:flex-row md:h-screen overflow-y-auto">
      {/* Left Side: Logo */}
      <div className="flex justify-center items-center bg-white w-full  md:h-full">
        <Image
          src="/Logo.jpg"
          width={700}
          height={250}
          alt="logo"
          className="object-contain"
          priority
        />
      </div>

      {/* Right Side: Login Form */}
      <div className="flex justify-center items-center bg-[#004175] w-full md:w-1/2 h-full p-6 overflow-y-auto">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center text-[#004175] mb-2">
            Login
          </h2>
          <p className="text-sm text-center text-gray-600 mb-6">
            Glad you're back!
          </p>
          <form className="space-y-5" >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
             
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#004175]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
              
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#004175]"
              />
            </div>

            <div className="text-right text-sm">
              <a href="#" className="text-[#004175] hover:underline">
                Forgot password?
              </a>
            </div>

            <Button type="submit" >
              Login
            </Button>

            <div className="text-right text-sm">
              <Link href="/signup" className="text-[#004175] hover:underline">
                Don't have an account?{" "}
                <span className="font-semibold">Sign Up</span>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
