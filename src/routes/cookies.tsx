import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "../components/LegalPage";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Política de Cookies — DataTaverno" },
      {
        name: "description",
        content:
          "Qué cookies y almacenamiento local usa el sitio de DataTaverno, para qué sirven y cómo puedes eliminarlos desde tu navegador.",
      },
      { property: "og:title", content: "Política de Cookies — DataTaverno" },
      {
        property: "og:description",
        content:
          "Qué cookies y almacenamiento local usa el sitio de DataTaverno, para qué sirven y cómo puedes eliminarlos desde tu navegador.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://data-systems-studio.lovable.app/cookies" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://data-systems-studio.lovable.app/cookies" }],
  }),
  component: CookiesPage,
});

function CookiesPage() {
  return (
    <LegalPage
      title="Política de Cookies"
      subtitle="Qué guardamos en tu navegador y cómo puedes borrarlo."
    >
      <LegalSection title="1. Qué son">
        <p>
          Las cookies y el almacenamiento local son pequeños archivos que un sitio guarda en tu
          navegador para recordar información entre visitas.
        </p>
      </LegalSection>

      <LegalSection title="2. Qué usamos en este sitio">
        <ul>
          <li>
            <strong>Almacenamiento técnico del chat:</strong> guardamos un identificador de sesión
            anónimo en tu navegador para mantener el hilo de la conversación con el asistente. Es
            necesario para que el chat funcione y no se usa para publicidad.
          </li>
          <li>
            <strong>Cookies técnicas del alojamiento:</strong> nuestro proveedor puede usar cookies
            estrictamente necesarias para servir el sitio de forma segura.
          </li>
        </ul>
        <p>
          Actualmente no utilizamos cookies publicitarias ni de seguimiento entre sitios. Si en el
          futuro añadimos analítica o píxeles de publicidad, actualizaremos esta página y
          solicitaremos tu consentimiento cuando corresponda.
        </p>
      </LegalSection>

      <LegalSection title="3. Cómo eliminarlas">
        <p>
          Puedes borrar cookies y el almacenamiento local desde la configuración de privacidad de tu
          navegador (Chrome, Safari, Firefox, Edge). Si eliminas el identificador del chat, se creará
          uno nuevo la próxima vez que abras el asistente y se perderá el historial previo de la
          conversación.
        </p>
      </LegalSection>

      <LegalSection title="4. Más información">
        <p>
          El tratamiento de los datos asociados se describe en nuestra Política de Privacidad. Para
          dudas escribe a{" "}
          <a className="text-mint hover:underline" href="mailto:gomezjulio13@gmail.com">
            gomezjulio13@gmail.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
