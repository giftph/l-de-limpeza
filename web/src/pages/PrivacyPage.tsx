import type { ReactNode } from 'react';
import { company, whatsappUrl } from '../lib/company';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const LAST_UPDATED = '29/12/2026';
// TODO: confirm retention period with the company before deploy.
const RETENTION_MONTHS = 12;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="font-display text-2xl font-bold text-brand-dark">{title}</h2>
      {children}
    </section>
  );
}

export function PrivacyPage() {
  useDocumentMeta(
    'Política de privacidade | L de Limpeza',
    'Quais dados a L de Limpeza coleta no pedido de orçamento, para que usa e como pedir a exclusão.',
  );

  const deletionUrl = whatsappUrl('Olá! Quero pedir a exclusão dos meus dados.');

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-12 leading-relaxed">
      <header>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-brand-dark">
          Política de privacidade
        </h1>
        <p className="mt-2 text-sm text-ink/70">Última atualização: {LAST_UPDATED}</p>
      </header>

      <Section title="Quem cuida dos seus dados">
        <p>
          {company.name}, CNPJ {company.cnpj}, com sede em {company.city}, é a responsável pelos
          dados enviados por este site, conforme a Lei Geral de Proteção de Dados (Lei nº
          13.709/2018).
        </p>
      </Section>

      <Section title="Quais dados coletamos">
        <p>Quando você pede um orçamento, coletamos:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>nome e telefone (WhatsApp);</li>
          <li>bairro;</li>
          <li>serviço desejado, tipo de imóvel, área aproximada e data desejada;</li>
          <li>observações que você escrever;</li>
          <li>data e hora em que você aceitou esta política.</li>
        </ul>
        <p>
          Não pedimos CPF, documentos nem dados de pagamento no site. Este site não usa cookies de
          rastreamento nem de publicidade.
        </p>
      </Section>

      <Section title="Para que usamos">
        <ul className="list-disc space-y-1 pl-6">
          <li>preparar e enviar o orçamento que você pediu;</li>
          <li>falar com você pelo WhatsApp sobre esse orçamento;</li>
          <li>agendar e realizar o serviço, se você aprovar.</li>
        </ul>
        <p>
          Usamos os dados com o seu consentimento e para os procedimentos que antecedem o contrato
          que você pediu. Não vendemos seus dados e não enviamos propaganda sem sua autorização.
        </p>
      </Section>

      <Section title="Com quem compartilhamos">
        <p>
          Os dados ficam guardados em um provedor de banco de dados na nuvem (Supabase), com acesso
          restrito à nossa equipe. O orçamento é enviado pelo WhatsApp. Fora isso, só compartilhamos
          dados se a lei exigir.
        </p>
      </Section>

      <Section title="Por quanto tempo guardamos">
        <p>
          Pedidos de orçamento que não viraram serviço são apagados em até {RETENTION_MONTHS} meses.
          Se você contratar um serviço, guardamos os dados pelo tempo necessário para prestar o
          serviço e cumprir obrigações legais.
        </p>
      </Section>

      <Section title="Seus direitos">
        <p>Você pode, a qualquer momento, pedir:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>confirmação de que temos seus dados e uma cópia deles;</li>
          <li>correção de dados errados ou desatualizados;</li>
          <li>exclusão dos seus dados;</li>
          <li>revogação do consentimento.</li>
        </ul>
        <p>
          Se achar que seus direitos não foram respeitados, você também pode reclamar na Autoridade
          Nacional de Proteção de Dados (ANPD).
        </p>
      </Section>

      <Section title="Como pedir a exclusão dos seus dados">
        <p>
          Mande uma mensagem pelo WhatsApp{' '}
          <a
            href={deletionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-dark underline underline-offset-4"
          >
            {company.whatsappDisplay}
          </a>{' '}
          informando o nome e o telefone usados no pedido. Respondemos em até 15 dias.
        </p>
      </Section>
    </article>
  );
}
