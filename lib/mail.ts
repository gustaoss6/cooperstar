import nodemailer from 'nodemailer';

export interface ContactPayload {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
}

const {
  MAIL_HOST,
  MAIL_PORT,
  MAIL_USER,
  MAIL_PASS,
  MAIL_TO,
  MAIL_FROM,
} = process.env;

const isProd = Boolean(MAIL_HOST && MAIL_USER && MAIL_PASS);

export async function sendContactEmail(payload: ContactPayload): Promise<void> {
  const data = new Date();
  const dataStr = data.toLocaleDateString('pt-BR');
  const horaStr = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const body = [
    `Nome: ${payload.nome}`,
    `E-mail: ${payload.email}`,
    `Assunto: ${payload.assunto}`,
    `Mensagem: ${payload.mensagem}`,
    `Data: ${dataStr}`,
    `Hora: ${horaStr}`,
  ].join('\n');

  if (!isProd) {
    console.info('[mail:dev]', { to: MAIL_TO ?? 'coopstar_express@hotmail.com', body });
    return;
  }

  const transporter = nodemailer.createTransport({
    host: MAIL_HOST,
    port: Number(MAIL_PORT ?? 587),
    secure: Number(MAIL_PORT) === 465,
    auth: { user: MAIL_USER, pass: MAIL_PASS },
  });

  await transporter.sendMail({
    from: MAIL_FROM ?? MAIL_USER,
    to: MAIL_TO ?? 'coopstar_express@hotmail.com',
    subject: `[Site] ${payload.assunto}`,
    text: body,
    replyTo: payload.email,
  });
}
