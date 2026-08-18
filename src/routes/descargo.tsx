import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "../components/LegalPage";

const title = "Descargo de Responsabilidad — DataTaverno";
const description =
  "Alcance de la información publicada por DataTaverno, límites de las respuestas del asistente de IA y ausencia de garantía de resultados comerciales.";

export const Route = createFileRoute("/descargo")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://data-systems-studio.lovable.app/descargo" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://data-systems-studio.lovable.app/descargo" }],
  }),
  component: DescargoPage,
});

function DescargoPage() {
  return (
    <LegalPage
      title="Descargo de Responsabilidad"
      subtitle="Qué alcance tiene la información de este sitio y del asistente de IA."
    >
      <LegalSection title="1. Carácter informativo">
        <p>
          Todo el contenido publicado en este sitio —incluidos precios de referencia, plazos,
          ejemplos y casos— tiene carácter informativo y orientativo. No sustituye asesoría legal,
          fiscal, contable ni de inversión.
        </p>
      </LegalSection>

      <LegalSection title="2. Asistente de IA">
        <p>
          El asistente de chat genera respuestas de forma automática mediante modelos de inteligencia
          artificial. Puede contener imprecisiones y no representa un compromiso contractual. Las
          condiciones definitivas de cualquier servicio se confirman siempre por escrito con una
          persona del equipo.
        </p>
      </LegalSection>

      <LegalSection title="3. Sin garantía de resultados">
        <p>
          Los resultados de proyectos anteriores no garantizan resultados equivalentes en otros
          negocios. El desempeño en ventas, posicionamiento o retorno de inversión depende de
          factores externos (mercado, producto, precio, operación, competencia) que no controlamos.
        </p>
      </LegalSection>

      <LegalSection title="4. Portafolio y terceros">
        <p>
          Los sitios enlazados en el portafolio son propiedad de sus respectivos clientes y pueden
          cambiar o dejar de estar disponibles sin previo aviso. No respondemos por su contenido
          posterior a la entrega ni por los servicios de plataformas de terceros.
        </p>
      </LegalSection>

      <LegalSection title="5. Límite de responsabilidad">
        <p>
          En la medida permitida por la ley, DataTaverno no será responsable por daños indirectos,
          pérdida de beneficios o lucro cesante derivados del uso de la información de este sitio.
          Consulta también nuestros{" "}
          <a className="text-mint hover:underline" href="/terminos">
            Términos y Condiciones
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
