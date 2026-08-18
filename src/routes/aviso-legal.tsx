import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "../components/LegalPage";

const title = "Aviso Legal — DataTaverno";
const description =
  "Datos de identificación del titular del sitio de DataTaverno, condiciones de acceso, propiedad intelectual, responsabilidad y ley aplicable.";

export const Route = createFileRoute("/aviso-legal")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://data-systems-studio.lovable.app/aviso-legal" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://data-systems-studio.lovable.app/aviso-legal" }],
  }),
  component: AvisoLegalPage,
});

function AvisoLegalPage() {
  return (
    <LegalPage
      title="Aviso Legal"
      subtitle="Identificación del titular y condiciones generales de acceso al sitio."
    >
      <LegalSection title="1. Titular del sitio">
        <p>
          Este sitio web es operado por <strong>DataTaverno</strong>, taller de sistemas de
          crecimiento y automatización a cargo de Julio César Gómez, con actividad profesional
          independiente. Contacto:{" "}
          <a className="text-mint hover:underline" href="mailto:gomezjulio13@gmail.com">
            gomezjulio13@gmail.com
          </a>{" "}
          ·{" "}
          <a
            className="text-mint hover:underline"
            href="https://wa.me/584242810798"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp +58 424 281 0798
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Objeto del sitio">
        <p>
          El sitio tiene como finalidad presentar los servicios de diseño web, e-commerce,
          adquisición de clientes, SEO y agentes de IA, mostrar proyectos realizados y habilitar
          canales de contacto comercial. No constituye una oferta vinculante ni asesoría profesional.
        </p>
      </LegalSection>

      <LegalSection title="3. Condiciones de acceso">
        <ul>
          <li>El acceso al sitio es libre y gratuito.</li>
          <li>
            El usuario se compromete a usarlo de forma lícita, sin dañar su funcionamiento ni
            intentar acceder a áreas o datos no autorizados.
          </li>
          <li>
            Está prohibida la extracción automatizada masiva de contenido y la reutilización
            comercial de los materiales sin autorización escrita.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Propiedad intelectual e industrial">
        <p>
          La marca, el nombre comercial, el diseño, los textos, gráficos y el código de este sitio
          pertenecen a DataTaverno o se utilizan bajo licencia. Las marcas de los proyectos mostrados
          en el portafolio pertenecen a sus respectivos titulares y se exhiben con fines
          demostrativos.
        </p>
      </LegalSection>

      <LegalSection title="5. Exclusión de responsabilidad">
        <p>
          DataTaverno procura mantener la información actualizada y el sitio disponible, pero no
          garantiza la ausencia de errores, interrupciones o indisponibilidades técnicas. Tampoco se
          responsabiliza por el contenido de sitios de terceros enlazados desde aquí.
        </p>
      </LegalSection>

      <LegalSection title="6. Ley aplicable">
        <p>
          Estas condiciones se rigen por la legislación aplicable en la República Bolivariana de
          Venezuela, salvo pacto distinto en el contrato de servicios correspondiente. Cualquier
          controversia se intentará resolver primero de buena fe entre las partes.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
