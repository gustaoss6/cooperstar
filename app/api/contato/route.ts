import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { sendContactEmail } from '@/lib/mail';

const schema = z.object({
  nome: z.string().min(2, 'Nome obrigatório'),
  email: z.string().email('E-mail inválido'),
  assunto: z.string().min(3, 'Assunto obrigatório'),
  mensagem: z.string().min(10, 'Mensagem muito curta'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await sendContactEmail(parsed.data);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[api/contato]', error);
    return NextResponse.json({ error: 'Falha ao enviar mensagem' }, { status: 500 });
  }
}
