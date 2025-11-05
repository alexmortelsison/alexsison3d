"use client";
import { RxHamburgerMenu } from "react-icons/rx";
import ScrambleLink from "./ScrambleLink";
import { useScramble } from "use-scramble";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";

const navLinks = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "Portfolio",
    link: "/portfolio",
  },
  {
    name: "Contact",
    link: "/contact",
  },
  {
    name: "About",
    link: "/about",
  },
];

export default function Navbar() {
  const alexRef = useScramble({
    text: "Alex",
    speed: 0.1,
    playOnMount: true,
    range: [65, 76, 69, 88, 83, 73, 79, 78],
    overdrive: false,
  });
  const sisonRef = useScramble({
    text: "Sison",
    speed: 0.3,
    playOnMount: true,
    range: [65, 76, 69, 88, 83, 73, 79, 78],
    overdrive: false,
  });
  return (
    <div>
      <div className="justify-between pt-8 px-24 absolute inset-0 z-50 xl:max-w-7xl xl:mx-auto text-white h-[30px] hidden lg:flex">
        <div>
          <Link className="text-4xl font-overcamebold" href={"/"}>
            <span className="font-overcamebold" ref={alexRef.ref}>
              Alex
            </span>
            <span
              className="font-overcameoutline text-red-500"
              ref={sisonRef.ref}
            >
              Sison
            </span>
          </Link>
        </div>

        <div className="flex space-x-4">
          {navLinks.map((item, index) => (
            <div key={index}>
              <ScrambleLink link={item.link} name={item.name} />
            </div>
          ))}
        </div>
      </div>
      <div className="pt-8 flex justify-end pr-12 absolute inset-0 z-50 text-white h-[30px] lg:hideen">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <RxHamburgerMenu />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[300px] h-[300px] space-y-3 pt-6">
            {navLinks.map((item, index) => (
              <div key={index}>
                <DropdownMenuItem className="">
                  <Link
                    href={item.link}
                    className="w-full text-center hover:bg-gray-300 py-2 rounded-xl"
                  >
                    {item.name}
                  </Link>
                </DropdownMenuItem>
              </div>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
