"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { RiMenuSearchLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_BAR, NAV_MENU_SECTIONS, PAGES, ADVERTISE_URL } from "@/lib/constants";
import IdeaSubmission from "./idea-submission";

const itemClass =
  "w-full justify-start bg-transparent hover:bg-muted text-black dark:text-white";

const MenuHeading = ({ children }: { children: React.ReactNode }) => (
  <p className="px-4 pt-4 pb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
    {children}
  </p>
);

/** The nav menu: search, every section, then the utility links. */
const Sidebar = () => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      router.push(PAGES.search(searchTerm));
      close();
      setSearchTerm("");
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger aria-label="Open menu">
        <RiMenuSearchLine className="w-6 h-auto dark:text-white text-black cursor-pointer" />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="overflow-y-auto"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <SheetHeader>
          <SheetTitle className="sr-only">Menu</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-1 p-4 pt-0">
          <div className="flex flex-col sm:flex-row gap-2 mb-2">
            <Input
              placeholder="Search"
              className="w-full justify-start bg-muted dark:text-white text-black"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <Button
              onClick={handleSearch}
              className="sm:hidden flex items-center gap-2"
              disabled={!searchTerm.trim()}
            >
              <Search className="w-4 h-4" />
              Search
            </Button>
          </div>

          <MenuHeading>Sections</MenuHeading>
          {[...NAV_BAR, ...NAV_MENU_SECTIONS].map((item) => (
            <Button key={item.href} asChild className={itemClass}>
              <Link href={item.href} onClick={close}>
                {item.name}
              </Link>
            </Button>
          ))}

          <MenuHeading>The Torch</MenuHeading>
          <Button asChild className={itemClass}>
            <Link href={PAGES.subscribe} onClick={close}>
              Subscribe
            </Link>
          </Button>
          <IdeaSubmission
            trigger={<Button className={itemClass}>Submit a Story</Button>}
          />
          <Button asChild className={itemClass}>
            <a href={ADVERTISE_URL}>Advertise</a>
          </Button>
          <Button asChild className={itemClass}>
            <Link href={PAGES.archive} onClick={close}>
              Archive
            </Link>
          </Button>
          <Button asChild className={itemClass}>
            <Link href={PAGES.donate} onClick={close}>
              Donate
            </Link>
          </Button>
          <IdeaSubmission
            defaultType="News Tip"
            trigger={<Button className={itemClass}>Tips</Button>}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Sidebar;
