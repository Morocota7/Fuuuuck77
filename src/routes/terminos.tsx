import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "../components/LegalPage";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos y Condiciones — DataTaverno" },
      {
        name: "description",
        content:
          "Condiciones de uso del sitio de DataTaverno y reglas generales de contratación de servicios de growth marketing y automatización con IA.",
      },
      { property: "og:title", content: "Términos y Condiciones — DataTaverno" },
      {
        property: "og:description",
        content:
          "Condiciones de uso del sitio de DataTaverno y reglas generales de contratación de servicios de growth marketing y automatización con IA.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://data-systems-studio.lovable.app/terminos" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://data-systems-studio.lovable.app/terminos" }],
  }),
  component: TerminosPage,
});

function TerminosPage() {
  return (
    <LegalPage
      title="Términos y Condiciones"
      subtitle="Reglas de uso del sitio y marco general de la contratación de servicios."
    >
      <LegalSection title="1. Aceptación">
        <p>
          Al navegar por este sitio o contactarnos por cualquiera de sus canales, aceptas estos
          términos. Si no estás de acuerdo, te pedimos no utilizar el sitio.
        </p>
      </LegalSection>

      <LegalSection title="2. Quiénes somos">
        <p>
          DataTaverno es un taller de sistemas de crecimiento y automatización operado por Julio
          César Gómez, que presta servicios de diseño web, e-commerce, adquisición, SEO y agentes de
          IA.
        </p>
      </LegalSection>

      <LegalSection title="3. Uso del sitio">
        <ul>
          <li>El contenido es informativo y puede cambiar sin previo aviso.</li>
          <li>
            No está permitido usar el sitio para actividades ilícitas, intentar vulnerar su
            seguridad, extraer datos de forma automatizada o suplantar identidades.
          </li>
          <li>
            El asistente de chat genera respuestas automáticas orientativas; no constituyen asesoría
            profesional ni una oferta vinculante.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Precios y presupuestos">
        <p>
          Los precios publicados son referenciales y sirven como punto de partida. El alcance,
          plazos, condiciones de pago y entregables definitivos se acuerdan por escrito en cada
          propuesta antes de iniciar el trabajo. Los precios no incluyen costos de terceros
          (dominios, alojamiento, licencias, pauta publicitaria, créditos de IA) salvo indicación
          expresa.
        </p>
      </LegalSection>

      <LegalSection title="5. Obligaciones del cliente">
        <p>
          Para ejecutar los proyectos el cliente debe entregar a tiempo la información, accesos,
          textos e imágenes necesarios, y contar con los derechos sobre los materiales que
          proporcione. Los retrasos en las entregas del cliente ajustan los plazos del proyecto.
        </p>
      </LegalSection>

      <LegalSection title="6. Propiedad intelectual">
        <p>
          La marca, el diseño y los contenidos de este sitio pertenecen a DataTaverno. Los
          entregables de cada proyecto pasan al cliente una vez pagados en su totalidad, salvo
          componentes, librerías o herramientas de terceros, que se rigen por sus propias licencias.
          DataTaverno conserva el derecho de mostrar el trabajo en su portafolio, salvo acuerdo en
          contrario.
        </p>
      </LegalSection>

      <LegalSection title="7. Resultados y responsabilidad">
        <p>
          Trabajamos con metodologías probadas, pero no garantizamos resultados comerciales
          específicos (ventas, posiciones en buscadores o retorno de inversión), ya que dependen de
          factores fuera de nuestro control. En la medida permitida por la ley, nuestra
          responsabilidad se limita al monto efectivamente pagado por el servicio en cuestión y no
          cubre daños indirectos o lucro cesante.
        </p>
      </LegalSection>

      <LegalSection title="8. Enlaces y servicios de terceros">
        <p>
          El sitio puede enlazar a plataformas de terceros. No controlamos su contenido ni sus
          políticas y no asumimos responsabilidad por ellos.
        </p>
      </LegalSection>

      <LegalSection title="9. Cancelaciones">
        <p>
          Las condiciones de cancelación y reembolso se establecen en cada propuesta. Como regla
          general, el trabajo ya ejecutado y los pagos a terceros no son reembolsables.
        </p>
      </LegalSection>

      <LegalSection title="10. Modificaciones y contacto">
        <p>
          Podemos actualizar estos términos publicando una nueva versión en esta página. Para
          cualquier consulta escribe a{" "}
          <a className="text-mint hover:underline" href="mailto:gomezjulio13@gmail.com">
            gomezjulio13@gmail.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
