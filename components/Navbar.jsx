"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

const ThemeIcon = ({ dark, toggleTheme }) => {
  return (
    <Image
      src={dark ? "/sun.svg" : "/moon.svg"}
      alt={dark ? "Sun icon" : "/Moon icon"}
      width={30}
      height={30}
      className="cursor-pointer"
      onClick={toggleTheme}
    />
  );
};
const Navbar = () => {
  const [dark, setDark] = useState(true);
  const toggleTheme = () => setDark(!dark);
  useEffect(() => {
    document.body.classList.toggle("light", !dark);
  }, [dark]);

  return (
    <nav className="py-4 px-[10vw] bg-bg flex justify-between items-center">
      <h1 className="text-2xl text-primary font-bold">Task Manager</h1>
      <ThemeIcon dark={dark} toggleTheme={toggleTheme} />
    </nav>
  );
};

export default Navbar;
