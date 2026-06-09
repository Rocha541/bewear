import { Header } from "@/components/common/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import SignInform from "./components/sign-in-form";
import SignUpForm from "./components/sign-up-form";

const Authentication = async () => {
  return (
    <>
      <Header />

      <main className="mx-auto grid max-w-6xl gap-8 px-5 py-8 md:grid-cols-[0.9fr_1.1fr] md:px-10 md:py-12">
        <section className="space-y-5">
          <span className="inline-flex rounded-full border border-[#cba258] bg-white px-4 py-2 text-xs font-semibold text-[#8b6a22] uppercase shadow-[var(--fashion-card-shadow)]">
            Area exclusiva
          </span>
          <h1 className="text-4xl leading-tight font-semibold text-[#006241] md:text-5xl">
            Entre para acompanhar seus pedidos e novidades.
          </h1>
          <p className="text-muted-foreground max-w-lg leading-7">
            Acesse sua conta para salvar dados, consultar compras e receber
            ofertas de colecoes selecionadas.
          </p>
        </section>

        <section>
          <Tabs defaultValue="sign-in" className="gap-5">
            <TabsList className="h-12 w-full rounded-full bg-[#edebe9] p-1">
              <TabsTrigger className="rounded-full" value="sign-in">
                Entrar
              </TabsTrigger>
              <TabsTrigger className="rounded-full" value="sign-up">
                Criar conta
              </TabsTrigger>
            </TabsList>
            <TabsContent className="w-full" value="sign-in">
              <SignInform />
            </TabsContent>
            <TabsContent className="w-full" value="sign-up">
              <SignUpForm />
            </TabsContent>
          </Tabs>
        </section>
      </main>
    </>
  );
};

export default Authentication;
