import {
  MailIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-10 bg-[#1E3932] px-5 py-10 text-white md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="text-2xl font-semibold">BEWEAR</p>
          <p className="max-w-sm text-sm leading-6 text-white/70">
            Moda premium para uma rotina elegante, com curadoria de pecas
            versateis, acabamentos limpos e compra simples.
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full border border-[#cba258] px-3 py-1 text-[#cba258]">
              Colecao especial
            </span>
            <span className="rounded-full border border-white/30 px-3 py-1 text-white/80">
              Envio nacional
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <p className="font-semibold">Beneficios</p>
          <div className="grid gap-3 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <TruckIcon className="size-4 text-white" />
              Frete gratis em selecoes
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheckIcon className="size-4 text-white" />
              Pagamento seguro
            </span>
            <span className="flex items-center gap-2">
              <SparklesIcon className="size-4 text-white" />
              Novidades toda semana
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <p className="font-semibold">Newsletter</p>
          <p className="text-sm leading-6 text-white/70">
            Receba lancamentos, ofertas VIP e guias de estilo.
          </p>
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-3 text-[#1E3932]">
            <MailIcon className="size-4" />
            <span className="text-sm font-semibold">contato@bewear.com</span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-white/15 pt-5 text-xs font-medium text-white/70 md:flex-row md:items-center md:justify-between">
        <p>Copyright 2026 BEWEAR. Todos os direitos reservados.</p>
        <p>Fashion retail premium com identidade original.</p>
      </div>
    </footer>
  );
};

export default Footer;
