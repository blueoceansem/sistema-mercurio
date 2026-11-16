import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2, Loader2 } from "lucide-react";

const schema = z.object({
  full_name: z.string().trim().min(2, "Informe seu nome completo").max(120),
  email: z.string().trim().email("E-mail inválido").max(200),
  whatsapp: z.string().trim().min(10, "WhatsApp com DDD").max(30),
  company: z.string().trim().min(1, "Informe a distribuidora").max(160),
  current_system: z.string().trim().min(1, "Conte qual sistema utiliza").max(160),
});
type Field = keyof z.infer<typeof schema>;
const fields: { name: Field; label: string; type: string }[] = [
  { name: "full_name", label: "Seu nome completo", type: "text" },
  { name: "email", label: "E-mail corporativo", type: "email" },
  { name: "whatsapp", label: "WhatsApp com DDD", type: "tel" },
  { name: "company", label: "Nome da distribuidora", type: "text" },
  { name: "current_system", label: "Qual sistema de gestão você utiliza hoje?", type: "text" },
];

export function TrialForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Partial<Record<Field, string>> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as Field] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("loading");
    const { error } = await supabase.from("trial_signups").insert(parsed.data);
    setStatus(error ? "error" : "done");
  }

  if (status === "done")
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <CheckCircle2 className="h-16 w-16 animate-floaty text-primary" />
        <h3 className="text-2xl font-bold text-foreground">Cadastro recebido!</h3>
        <p className="text-muted-foreground">Em breve nossa equipe entra em contato para liberar seu teste grátis.</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="mb-1.5 block text-sm font-medium text-foreground">{f.label}</label>
          <input id={f.name} name={f.name} type={f.type} className="w-full rounded-xl border-2 border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15" />
          {errors[f.name] && <p className="mt-1 text-xs text-destructive">{errors[f.name]}</p>}
        </div>
      ))}
      {status === "error" && <p className="text-sm text-destructive">Não foi possível enviar. Tente novamente.</p>}
      <button disabled={status === "loading"} className="flex w-full items-center justify-center gap-2 rounded-full bg-sun px-8 py-4 text-base font-bold uppercase tracking-wide text-sun-foreground shadow-sun transition hover:-translate-y-0.5 hover:brightness-105 disabled:opacity-70">
        {status === "loading" && <Loader2 className="h-5 w-5 animate-spin" />}
        Experimente grátis 7 dias!
      </button>
    </form>
  );
}
