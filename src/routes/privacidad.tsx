import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "../components/LegalPage";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de Privacidad — DataTaverno" },
      {
        name: "description",
        content:
          "Cómo DataTaverno recopila, usa y protege los datos personales de quienes visitan el sitio o contactan por formulario, chat o WhatsApp.",
      },
      { property: "og:title", content: "Política de Privacidad — DataTaverno" },
      {
        property: "og:description",
        content:
          "Cómo DataTaverno recopila, usa y protege los datos personales de quienes visitan el sitio o contactan por formulario, chat o WhatsApp.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://data-systems-studio.lovable.app/privacidad" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://data-systems-studio.lovable.app/privacidad" }],
  }),
  component: PrivacidadPage,
});

function PrivacidadPage() {
  return (
    <LegalPage
      title="Política de Privacidad"
      subtitle="Cómo tratamos la información que nos compartes al usar este sitio."
    >
      <LegalSection title="1. Responsable del tratamiento">
        <p>
          DataTaverno, taller de sistemas de crecimiento y automatización, operado por Julio César
          Gómez. Contacto:{" "}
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

      <LegalSection title="2. Qué datos recopilamos">
        <ul>
          <li>
            <strong>Datos que nos das tú:</strong> nombre, correo electrónico, teléfono, empresa y el
            contenido de los mensajes que envías por el formulario de contacto, el chat del sitio o
            WhatsApp.
          </li>
          <li>
            <strong>Datos técnicos básicos:</strong> información generada automáticamente al navegar
            (dirección IP, tipo de navegador y dispositivo, páginas visitadas) por parte de nuestro
            proveedor de alojamiento, con fines de seguridad y funcionamiento.
          </li>
          <li>
            <strong>Identificador de sesión del chat:</strong> un código anónimo guardado en tu
            navegador para mantener el hilo de conversación con el asistente.
          </li>
        </ul>
        <p>
          No solicitamos datos sensibles (salud, creencias, datos financieros). Por favor no los
          incluyas en tus mensajes.
        </p>
      </LegalSection>

      <LegalSection title="3. Para qué usamos los datos">
        <ul>
          <li>Responder tus consultas y preparar propuestas de servicio.</li>
          <li>Prestar y facturar los servicios contratados.</li>
          <li>Mantener la seguridad y el correcto funcionamiento del sitio.</li>
          <li>
            Enviarte comunicaciones relacionadas con el proyecto o servicio. No enviamos publicidad
            masiva sin tu consentimiento previo.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Base para el tratamiento">
        <p>
          Tratamos tus datos con tu consentimiento (al enviarnos un mensaje), para ejecutar un
          contrato o presupuesto solicitado, y por interés legítimo en mantener el sitio seguro y
          operativo.
        </p>
      </LegalSection>

      <LegalSection title="5. Con quién se comparten">
        <p>
          No vendemos ni cedemos tus datos. Solo los procesan proveedores tecnológicos necesarios
          para operar el sitio y la atención al cliente, actuando por nuestras instrucciones:
        </p>
        <ul>
          <li>Proveedor de alojamiento y despliegue del sitio web.</li>
          <li>
            Proveedor de automatización que procesa los mensajes del asistente de chat y del
            proveedor de modelos de IA utilizado para generar las respuestas.
          </li>
          <li>WhatsApp y el proveedor de correo electrónico, cuando eliges esos canales.</li>
        </ul>
        <p>
          Estos proveedores pueden almacenar información en servidores fuera de tu país. También
          podemos divulgar datos cuando lo exija una autoridad competente.
        </p>
      </LegalSection>

      <LegalSection title="6. Cuánto tiempo los conservamos">
        <p>
          Conservamos las consultas mientras exista una relación comercial o interés en el servicio,
          y después durante el plazo necesario para cumplir obligaciones legales o contables. Puedes
          pedir su eliminación en cualquier momento.
        </p>
      </LegalSection>

      <LegalSection title="7. Tus derechos">
        <p>
          Puedes solicitar acceso, rectificación, eliminación, oposición o portabilidad de tus datos,
          así como retirar tu consentimiento, escribiendo a{" "}
          <a className="text-mint hover:underline" href="mailto:gomezjulio13@gmail.com">
            gomezjulio13@gmail.com
          </a>
          . Respondemos dentro de un plazo razonable tras verificar tu identidad.
        </p>
      </LegalSection>

      <LegalSection title="8. Seguridad">
        <p>
          Aplicamos medidas razonables para proteger la información: conexión cifrada (HTTPS), acceso
          restringido a las cuentas y proveedores con estándares de seguridad reconocidos. Ningún
          sistema es infalible, por lo que no podemos garantizar seguridad absoluta.
        </p>
      </LegalSection>

      <LegalSection title="9. Menores de edad">
        <p>
          Este sitio se dirige a personas y empresas mayores de 18 años. No recopilamos datos de
          menores de forma consciente.
        </p>
      </LegalSection>

      <LegalSection title="10. Cambios">
        <p>
          Podemos actualizar esta política. La versión vigente será siempre la publicada en esta
          página.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
