import { NavMenus } from "@/utils/helper";
import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const Header = () => {
  const [activeSection, setActiveSection] = React.useState("home");
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      if (scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  //   read URL on load + back/forward navigation

  React.useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const section = params.get("section");
      setActiveSection(section || "home");
    };

    syncFromUrl();

    window.addEventListener("popstate", syncFromUrl);

    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const handleNavigationalLinkClick = (menu) => {
    const url = new URL(window.location);

    if (menu.key === "home") {
      // clean the url for home
      url.search = "";
      window.history.pushState({}, "", url);

      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("home");
      return;
    }

    // other sections

    url.searchParams.set("section", menu.key);
    window.history.pushState({}, "", url);

    document
      .getElementById(menu.key)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

    setActiveSection(menu.key);
  };

  return (
    <header
      className={`
    flex items-center justify-between w-full  p-4 md:p-8 fixed top-0 left-0 z-50
    `}
    >
      <div
        className={`flex items-center justify-between container mx-auto transition-all duration-300 ease-in-out ${isScrolled ? " w-full md:w-3/4 p-6 backdrop-blur-3xl mt-8  rounded-xl shadow-lg bg-linear-to-br bg-white/10 to-10%" : " w-full "}`}
      >
        <h2 className="text-2xl md:text-3xl italic font-serif font-normal text-neutral-700">
          Madison.
        </h2>
        <nav className="hidden md:block">
          <ul className="flex items-center gap-6">
            {NavMenus.map((menu, index) => {
              const isActive = activeSection === menu.key;

              return (
                <li key={menu.key}>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigationalLinkClick(menu);
                    }}
                    className={cn(
                      "text-neutral-600 hover:text-neutral-800 hover:font-semibold transition-all ease-in-out duration-75 p-2.5",
                      isActive && "text-neutral-800 font-semibold",
                    )}
                    href={menu.url}
                  >
                    {menu.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center justify-center gap-2">
          <a
            href="/?section=contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavigationalLinkClick({
                label: "Contact",
                url: "/?section=contact",
                key: "contact",
              });
            }}
          >
            <Button size="sm" className={"cursor-pointer"}>
              Contact
            </Button>
          </a>

          <Sheet>
            <SheetTrigger className="block md:hidden">
              <Menu />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle />
              </SheetHeader>

              <nav>
                <ul className="flex items-start flex-col justify-start gap-12">
                  {NavMenus.map((menu, index) => {
                    const isActive = activeSection === menu.key;

                    return (
                      <li key={menu.key}>
                        <a
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigationalLinkClick(menu);
                          }}
                          className={cn(
                            "text-neutral-600 hover:text-neutral-800 hover:font-semibold transition-all ease-in-out duration-75 p-2.5",
                            isActive && "text-neutral-800 font-semibold",
                          )}
                          href={menu.url}
                        >
                          {menu.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
