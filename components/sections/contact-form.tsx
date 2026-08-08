'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Loader2, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const contactSchema = z.object({
  nome: z.string().min(2, 'Por favor, digite seu nome.'),
  email: z.string().email('Digite um e-mail válido.'),
  assunto: z.string().min(3, 'Por favor, digite o assunto.'),
  mensagem: z.string().min(10, 'Por favor, digite sua mensagem (mín. 10 caracteres).'),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  });

  async function onSubmit(values: ContactValues) {
    setSubmitting(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'ac489b0f-22d5-4ec9-9771-bd469ed319b8',
          name: values.nome,
          email: values.email,
          subject: values.assunto,
          message: values.mensagem,
          // Também enviamos as chaves em português caso o template use
          nome: values.nome,
          assunto: values.assunto,
          mensagem: values.mensagem,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Falha no envio');
      }

      setIsSuccess(true);
      toast.success('Mensagem enviada com sucesso!');
      reset();
    } catch (err: any) {
      console.error(err);
      toast.error('Não foi possível enviar. Tente novamente ou ligue para nós.');
    } finally {
      setSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 bg-card border rounded-xl shadow-sm space-y-6 animate-fade-in">
        <div className="rounded-full bg-emerald-50 dark:bg-emerald-950/30 p-3 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-12 w-12" aria-hidden />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            Mensagem Enviada!
          </h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Sua mensagem foi recebida com sucesso. Nossa equipe entrará em contato o mais breve possível.
          </p>
        </div>
        <Button 
          type="button" 
          variant="outline"
          onClick={() => setIsSuccess(false)}
          className="mt-2"
        >
          Enviar outra mensagem <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="nome">Nome</Label>
          <Input
            id="nome"
            placeholder="Seu nome"
            aria-invalid={Boolean(errors.nome)}
            {...register('nome')}
          />
          {errors.nome && <p className="text-sm text-accent-600">{errors.nome.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            placeholder="voce@empresa.com"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
          />
          {errors.email && <p className="text-sm text-accent-600">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="assunto">Assunto</Label>
        <Input
          id="assunto"
          placeholder="Ex.: Coleta de documentos"
          aria-invalid={Boolean(errors.assunto)}
          {...register('assunto')}
        />
        {errors.assunto && <p className="text-sm text-accent-600">{errors.assunto.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="mensagem">Mensagem</Label>
        <Textarea
          id="mensagem"
          placeholder="Conte o que precisa: origem, destino e horário..."
          aria-invalid={Boolean(errors.mensagem)}
          {...register('mensagem')}
        />
        {errors.mensagem && <p className="text-sm text-accent-600">{errors.mensagem.message}</p>}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Enviando...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden /> Enviar mensagem
            </>
          )}
        </Button>
        <Button type="button" variant="ghost" onClick={() => reset()}>
          Limpar
        </Button>
      </div>
    </form>
  );
}
