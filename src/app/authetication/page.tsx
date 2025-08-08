import { Header } from "@/components/common/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import SignInform from "./components/sign-in-form";
import SignUpForm from "./components/sign-up-form";

const Authentication = async () => {
  return (
    <>
      <Header />

      <div className="flex w-full  flex-col gap-6 p-5">
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="sign-in">Entrar</TabsTrigger>
            <TabsTrigger value="sign-up">criar conta</TabsTrigger>
          </TabsList>
          <TabsContent  className="w-full"value="sign-in">
            <SignInform />
          </TabsContent>
          <TabsContent className="w-full" value="sign-up">
            <SignUpForm />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
};

export default Authentication;
