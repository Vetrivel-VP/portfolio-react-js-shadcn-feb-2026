import { Github } from "lucide-react";
import { Twitch } from "lucide-react";
import { Instagram } from "lucide-react";
import { Facebook } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <footer className="w-full container mx-auto bg-black min-h-72 flex flex-col items-center justify-center gap-6">
      <h2 className="text-4xl md:text-6xl font-semibold text-neutral-50 font-serif italic">
        Madison Ross
      </h2>

      <div className="flex items-center justify-center gap-8">
        <a href="#" target="_blank">
          <Facebook className="text-2xl text-neutral-50 hover:scale-110 transition-all duration-150 ease-in-out" />
        </a>

        <a href="#" target="_blank">
          <Github className="text-2xl text-neutral-50 hover:scale-110 transition-all duration-150 ease-in-out" />
        </a>

        <a href="#" target="_blank">
          <Instagram className="text-2xl text-neutral-50 hover:scale-110 transition-all duration-150 ease-in-out" />
        </a>

        <a href="#" target="_blank">
          <Twitch className="text-2xl text-neutral-50 hover:scale-110 transition-all duration-150 ease-in-out" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
