"use client";

import {
  HomeIcon,
  LogInIcon,
  LogOutIcon,
  MenuIcon,
  SearchIcon,
  ShirtIcon,
  ShoppingBagIcon,
  UserRoundIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { authClient } from "@/lib/auth-client";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

const categoryLinks = [
  "Camisetas",
  "Bermuda & Shorts",
  "Calcas",
  "Jaquetas & Moletons",
  "Tenis",
  "Acessorios",
];

export const Header = () => {
  const { data: session } = authClient.useSession();
  const firstName = session?.user?.name?.split(" ")?.[0];

  return (
    <header className="z-40 w-full bg-white shadow-[var(--fashion-nav-shadow)]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-5 md:px-11">
        <div className="flex min-w-0 items-center gap-3">
          {session?.user ? (
            <Avatar className="size-8 border border-black/10">
              <AvatarImage src={session?.user?.image as string | undefined} />
              <AvatarFallback className="bg-accent text-primary text-xs">
                {session?.user?.name?.split(" ")?.[0]?.[0]}
                {session?.user?.name?.split(" ")?.[1]?.[0]}
              </AvatarFallback>
            </Avatar>
          ) : (
            <UserRoundIcon className="size-6 text-[#1E3932]" />
          )}
          <p className="text-foreground hidden truncate text-sm font-semibold sm:block">
            Ola, {firstName ?? "visitante"}!
          </p>
        </div>

        <Link href="/" className="flex items-center justify-center">
          <Image
            src="/logo.svg"
            alt="BEWEAR"
            width={130}
            height={34}
            style={{ height: "auto" }}
            priority
          />
        </Link>

        <div className="flex items-center justify-end gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="hidden size-9 md:inline-flex"
            aria-label="Buscar"
          >
            <SearchIcon />
          </Button>
          <span className="hidden h-4 w-px bg-black/15 md:block" />
          <Button
            variant="ghost"
            size="icon"
            className="hidden size-9 md:inline-flex"
            aria-label="Sacola"
          >
            <ShoppingBagIcon />
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Abrir menu">
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-background">
              <SheetHeader>
                <SheetTitle className="text-primary">BEWEAR</SheetTitle>
              </SheetHeader>
              <div className="space-y-6 px-5">
                <nav className="grid gap-3">
                  <Button variant="ghost" className="justify-start" asChild>
                    <Link href="/">
                      <HomeIcon />
                      Inicio
                    </Link>
                  </Button>
                  <Button variant="ghost" className="justify-start" asChild>
                    <Link href="/product">
                      <ShirtIcon />
                      Produtos
                    </Link>
                  </Button>
                  {categoryLinks.map((category) => (
                    <Button
                      key={category}
                      variant="ghost"
                      className="justify-start"
                      asChild
                    >
                      <Link href="/product">{category}</Link>
                    </Button>
                  ))}
                </nav>

                {session?.user ? (
                  <div className="flex justify-between gap-4 rounded-xl bg-white p-4 shadow-[var(--fashion-card-shadow)]">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage
                          src={session?.user?.image as string | undefined}
                        />
                        <AvatarFallback>
                          {session?.user?.name?.split(" ")?.[0]?.[0]}
                          {session?.user?.name?.split(" ")?.[1]?.[0]}
                        </AvatarFallback>
                      </Avatar>

                      <div>
                        <h3 className="font-semibold">{session?.user?.name}</h3>
                        <span className="text-muted-foreground block text-xs">
                          {session?.user?.email}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Sair"
                      onClick={() => authClient.signOut()}
                    >
                      <LogOutIcon />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-[var(--fashion-card-shadow)]">
                    <h2 className="font-semibold">Ola. Faca seu login!</h2>
                    <Button size="icon" asChild>
                      <Link href="/authetication" aria-label="Entrar">
                        <LogInIcon />
                      </Link>
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <nav className="scrollbar-hide text-muted-foreground mx-auto flex max-w-[1440px] items-center justify-between gap-8 overflow-x-auto px-5 pb-5 text-sm font-medium md:px-[156px]">
        {categoryLinks.map((category) => (
          <Link
            key={category}
            href="/product"
            className="hover:text-primary shrink-0 transition-colors"
          >
            {category}
          </Link>
        ))}
      </nav>
    </header>
  );
};
