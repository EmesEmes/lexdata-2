import { SiteContent, ServiceCategory } from './types';

export const CONTENT: SiteContent = {
  nav: {
    home: { es: "Inicio", en: "Home" },
    services: { es: "Servicios", en: "Services" },
    about: { es: "Nosotros", en: "About Us" },
    contact: { es: "Contacto", en: "Contact" },
  },
  hero: {
    title: { 
      es: "Tu aliado estratégico en soluciones jurídicas integrales", 
      en: "Your strategic ally in comprehensive legal solutions" 
    },
    subtitle: { 
      es: "Expertos en trámites internacionales, inmobiliarios y societarios.", 
      en: "Experts in international, real estate, and corporate procedures." 
    },
    cta: { es: "Explorar Servicios", en: "Explore Services" }
  },
  about: {
    title: { es: "Sobre Lexdata Services", en: "About Lexdata Services" },
    mainText: {
      es: "Lexdata Services es una firma ecuatoriana de consultoría legal, concebida para la era digital. Ofrecemos soluciones jurídicas especializadas y de alto valor en las áreas inmobiliaria, notarial, municipal y registral. Brindamos asesoría experta y patrocinio legal para la formalización de escrituras públicas, adaptándonos a las necesidades de un mercado dinámico y globalizado. Con Lexdata Services, accedes a un servicio personalizado y eficiente. Simplificamos tus trámites, coordinando cada paso con precisión y puntualidad. Te liberamos de todas las filas y resolvemos cualquier complicación y al concluir exitosamente tus gestiones te hacemos llegar tus documentos a cualquier parte de Ecuador o del mundo.",
      en: "Lexdata Services is an Ecuadorian legal consultancy firm, conceived for the digital age. We offer specialized, high-value legal solutions in real estate, notary, municipal, and registry areas. We provide expert advice and legal sponsorship for the formalization of public deeds, adapting to the needs of a dynamic and globalized market. With Lexdata Services, you access personalized and efficient service. We simplify your procedures, coordinating every step with precision and punctuality. We free you from all lines and resolve any complications, and upon successfully concluding your arrangements, we deliver your documents to any part of Ecuador or the world."
    },
    missionTitle: { es: "Nuestra Misión", en: "Our Mission" },
    missionText: { 
      es: "Proporcionar seguridad jurídica y tranquilidad a nuestros clientes a través de soluciones legales ágiles, transparentes y tecnológicamente avanzadas.", 
      en: "To provide legal security and peace of mind to our clients through agile, transparent, and technologically advanced legal solutions." 
    },
    visionTitle: { es: "Nuestra Visión", en: "Our Vision" },
    visionText: { 
      es: "Ser la firma líder en gestión legal remota y presencial en Ecuador, reconocida por nuestra eficiencia y capacidad de conectar a los ecuatorianos en el mundo con sus trámites locales.", 
      en: "To be the leading firm in remote and in-person legal management in Ecuador, recognized for our efficiency and ability to connect Ecuadorians worldwide with their local procedures." 
    }
  },
  cta: {
    title: { es: "¿Listo para empezar?", en: "Ready to get started?" },
    text: { es: "Contáctanos hoy mismo y agiliza tus trámites legales.", en: "Contact us today and streamline your legal procedures." },
    button: { es: "Contactar por WhatsApp", en: "Contact via WhatsApp" }
  }
};

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: "bienes-raices",
    title: { es: "Bienes Raíces e Inmobiliarios", en: "Real Estate & Property" },
    description: { es: "Gestión integral de propiedades y terrenos.", en: "Comprehensive property and land management." },
    image: "https://picsum.photos/800/600?random=1",
    services: [
      {
        id: "compraventa",
        name: { es: "Compraventa", en: "Purchase and Sale" },
        description: { es: "Legalización de transferencia de dominio de bienes inmuebles.", en: "Legalization of transfer of ownership of real estate." },
        requirements: [
          { es: "Cédulas de identidad de comprador y vendedor", en: "IDs of buyer and seller" },
          { es: "Escritura anterior", en: "Previous deed" },
          { es: "Certificado de gravámenes actualizado", en: "Updated lien certificate" },
          { es: "Pago de impuestos prediales", en: "Property tax payment" }
        ],
        procedure: [
          { es: "Revisión de documentos habilitantes", en: "Review of supporting documents" },
          { es: "Elaboración de minuta", en: "Drafting of the minute" },
          { es: "Firma en notaría", en: "Signature at notary" },
          { es: "Inscripción en el Registro de la Propiedad", en: "Registration in the Property Registry" }
        ]
      },
      {
        id: "promesa-compraventa",
        name: { es: "Promesas de Compraventa", en: "Promise of Sale" },
        description: { es: "Acuerdo legal para asegurar la compra futura de un bien.", en: "Legal agreement to secure the future purchase of a property." },
        requirements: [
          { es: "Cédulas y papeletas de votación", en: "IDs and voting papers" },
          { es: "Certificado del bien", en: "Property certificate" }
        ],
        procedure: [
          { es: "Redacción de cláusulas y plazos", en: "Drafting of clauses and deadlines" },
          { es: "Elevación a escritura pública", en: "Elevation to public deed" }
        ]
      },
      {
        id: "donacion",
        name: { es: "Donación", en: "Donation" },
        description: { es: "Transferencia gratuita de bienes inmuebles.", en: "Free transfer of real estate assets." },
        requirements: [
          { es: "Insinuación notarial (si aplica)", en: "Notarial insinuation (if applicable)" },
          { es: "Documentos de identidad", en: "Identity documents" }
        ],
        procedure: [
          { es: "Valoración del bien", en: "Property valuation" },
          { es: "Declaración de impuestos a la donación", en: "Donation tax declaration" },
          { es: "Firma y registro", en: "Signing and registration" }
        ]
      },
      {
        id: "particion",
        name: { es: "Partición y Adjudicación", en: "Partition and Adjudication" },
        description: { es: "División de bienes hereditarios o gananciales.", en: "Division of hereditary or marital assets." },
        requirements: [
          { es: "Posesión efectiva", en: "Effective possession" },
          { es: "Levantamiento planimétrico", en: "Planimentric survey" }
        ],
        procedure: [
          { es: "Acuerdo entre las partes", en: "Agreement between parties" },
          { es: "Aprobación municipal", en: "Municipal approval" },
          { es: "Escritura de partición", en: "Partition deed" }
        ]
      }
    ]
  },
  {
    id: "poderes",
    title: { es: "Poderes", en: "Powers of Attorney" },
    description: { es: "Representación legal para trámites a distancia.", en: "Legal representation for remote procedures." },
    image: "https://picsum.photos/800/600?random=2",
    services: [
      {
        id: "poder-especial",
        name: { es: "Poderes Especiales", en: "Special Powers of Attorney" },
        description: { es: "Autorización para un acto jurídico específico.", en: "Authorization for a specific legal act." },
        requirements: [
          { es: "Datos exactos del apoderado", en: "Exact details of the proxy" },
          { es: "Detalle del encargo específico", en: "Detail of the specific assignment" }
        ],
        procedure: [
          { es: "Redacción del mandato", en: "Drafting of the mandate" },
          { es: "Firma presencial o telemática", en: "In-person or remote signature" }
        ]
      },
      {
        id: "poder-general",
        name: { es: "Poderes Generales", en: "General Powers of Attorney" },
        description: { es: "Representación amplia para administración de bienes.", en: "Broad representation for asset administration." },
        requirements: [
          { es: "Cédula del mandante y mandatario", en: "ID of principal and agent" }
        ],
        procedure: [
          { es: "Elaboración de minuta amplia", en: "Drafting of broad minute" },
          { es: "Protocolización notarial", en: "Notarial protocolization" }
        ]
      }
    ]
  },
  {
    id: "societario",
    title: { es: "Societario", en: "Corporate" },
    description: { es: "Constitución y gestión de compañías.", en: "Incorporation and management of companies." },
    image: "https://picsum.photos/800/600?random=3",
    services: [
      {
        id: "cia-limitada",
        name: { es: "Constitución Cía. Limitada", en: "LLC Incorporation" },
        description: { es: "Creación de empresas de responsabilidad limitada.", en: "Creation of limited liability companies." },
        requirements: [
          { es: "Mínimo 2 socios", en: "Minimum 2 partners" },
          { es: "Capital mínimo $400", en: "Minimum capital $400" }
        ],
        procedure: [
          { es: "Reserva de nombre", en: "Name reservation" },
          { es: "Elaboración de estatutos", en: "Drafting of bylaws" },
          { es: "Inscripción Registro Mercantil", en: "Mercantile Registry Registration" }
        ]
      },
      {
        id: "cia-anonima",
        name: { es: "Constitución Cía. Anónima", en: "Corporation Incorporation" },
        description: { es: "Sociedades por acciones para grandes capitales.", en: "Joint-stock companies for large capital." },
        requirements: [
          { es: "Capital mínimo $800", en: "Minimum capital $800" },
          { es: "Accionistas", en: "Shareholders" }
        ],
        procedure: [
          { es: "Aprobación Superintendencia", en: "Superintendence Approval" },
          { es: "Constitución notarial", en: "Notarial constitution" }
        ]
      },
      {
        id: "sociedades-civiles",
        name: { es: "Sociedades Civiles y Comerciales", en: "Civil & Commercial Societies" },
        description: { es: "Estructuras flexibles para negocios o patrimonio.", en: "Flexible structures for business or assets." },
        requirements: [
          { es: "Objeto social definido", en: "Defined corporate purpose" }
        ],
        procedure: [
          { es: "Acuerdo privado o público", en: "Private or public agreement" },
          { es: "Registro", en: "Registration" }
        ]
      }
    ]
  },
  {
    id: "salidas",
    title: { es: "Salidas de Menores", en: "Minor Exit Permits" },
    description: { es: "Permisos legales para viaje de menores de edad.", en: "Legal permits for minors traveling." },
    image: "https://picsum.photos/800/600?random=4",
    services: [
      {
        id: "permiso-salida",
        name: { es: "Autorización de Salida del País", en: "Exit Authorization" },
        description: { es: "Documento notarial para viaje de niños/as sin uno o ambos padres.", en: "Notarial document for children traveling without one or both parents." },
        requirements: [
          { es: "Partida de nacimiento", en: "Birth certificate" },
          { es: "Cédulas de padres y menor", en: "IDs of parents and minor" },
          { es: "Datos de viaje", en: "Travel details" }
        ],
        procedure: [
          { es: "Comparecencia de padres", en: "Appearance of parents" },
          { es: "Firma y validación sistema migratorio", en: "Signature and migration system validation" }
        ]
      }
    ]
  },
  {
    id: "escrituras",
    title: { es: "Escrituras Electrónicas", en: "Electronic Deeds" },
    description: { es: "Modernización y digitalización documental.", en: "Modernization and document digitization." },
    image: "https://picsum.photos/800/600?random=5",
    services: [
      {
        id: "digitalizacion",
        name: { es: "Generación de Escrituras Electrónicas", en: "Electronic Deed Generation" },
        description: { es: "Documentos con firma electrónica y validez legal.", en: "Documents with electronic signature and legal validity." },
        requirements: [
          { es: "Firma electrónica vigente", en: "Valid electronic signature" }
        ],
        procedure: [
          { es: "Desmaterialización de documentos", en: "Dematerialization of documents" },
          { es: "Certificación notarial digital", en: "Digital notarial certification" }
        ]
      }
    ]
  }
];