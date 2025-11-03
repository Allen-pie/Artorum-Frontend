import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  LucideChevronDown,
  LucideCircleUser,
  LucideSearch,
} from "lucide-react";
import React, { useState } from "react";

function NavigationLink({
  className,
  children,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "px-4 py-1 text-center rounded-lg hover:bg-ring/20 transition-colors duration-200 ease-in-out cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}

export default function NavBar() {
  const [openSearchBar, setOpenSearchBar] = useState<boolean>(false);
  const [openDropDownTopics, setOpenDropDownTopics] = useState<boolean>(false);

  return (
    <header className="py-2 px-4">
      <div className="grid grid-cols-[auto_1fr_1fr] max-h-fit">

        <a className="flex items-center gap-2 text-2xl font-bold">
          <img src="./public/rock.png" className="w-10" />
          <h1>Artorum</h1>
        </a>

        <div className="flex p-2 gap-y-1 gap-x-6 ml-7">
          <NavigationLink>Home</NavigationLink>
          <NavigationLink>
            <DropdownMenu
              open={openDropDownTopics}
              onOpenChange={setOpenDropDownTopics}
            >
              <DropdownMenuTrigger className="cursor-pointer">
                <div className="flex items-center gap-x-1">
                  Topics
                  <LucideChevronDown
                    size={20}
                    offset={20}
                    className={cn(
                      "transition-transform duration-300 ease-in-out",
                      openDropDownTopics ? "rotate-180" : "rotate-0"
                    )}
                  />
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuItem>Subscription</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </NavigationLink>

          <NavigationLink>About</NavigationLink>
        </div>

        <div className="flex items-center gap-6 justify-end">
          {openSearchBar ? (
            <div className=" flex w-3/4 items-center rounded-xl px-1.5 bg-ring/30">
              <LucideSearch size={24} color="gray" />
              <Input
                autoFocus={true}
                className="border-none focus-visible:ring-0"
                placeholder="Search"
                onBlur={() => setOpenSearchBar(false)}
              />
            </div>
          ) : (
            <LucideSearch
              size={27}
              onClick={() => setOpenSearchBar(true)}
              className="cursor-pointer"
            />
          )}
          <LucideCircleUser size={27} className="cursor-pointer" />
        </div>
      </div>
    </header>
  );
}
