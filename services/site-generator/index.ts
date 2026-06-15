import type {
  GeneratedContent,
  GeneratedSEO,
  SiteColors,
  ContactInfo,
  SocialMedia,
  VisualStyle,
} from "@/types";

interface GenerateSiteParams {
  businessName: string;
  content: GeneratedContent;
  seo: GeneratedSEO;
  colors: SiteColors;
  contact: ContactInfo;
  socialMedia?: SocialMedia;
  style: VisualStyle;
}

const STYLE_CONFIG: Record<VisualStyle, { fontFamily: string; borderRadius: string; heroGradient: string }> = {
  moderno: {
    fontFamily: "'Inter', sans-serif",
    borderRadius: "12px",
    heroGradient: "linear-gradient(135deg, {primary} 0%, {secondary} 100%)",
  },
  minimalista: {
    fontFamily: "'Inter', sans-serif",
    borderRadius: "4px",
    heroGradient: "linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)",
  },
  corporativo: {
    fontFamily: "'Inter', sans-serif",
    borderRadius: "8px",
    heroGradient: "linear-gradient(135deg, {primary} 0%, #1a1a2e 100%)",
  },
  premium: {
    fontFamily: "'Inter', sans-serif",
    borderRadius: "16px",
    heroGradient: "linear-gradient(135deg, #0f0f0f 0%, {primary} 100%)",
  },
  tecnologico: {
    fontFamily: "'Inter', sans-serif",
    borderRadius: "8px",
    heroGradient: "linear-gradient(135deg, #0a0a0a 0%, {primary}22 100%)",
  },
};

export function generateSiteHTML(params: GenerateSiteParams): string {
  const { businessName, content, seo, colors, contact, socialMedia, style } = params;
  const styleConfig = STYLE_CONFIG[style];

  const heroGradient = styleConfig.heroGradient
    .replace("{primary}", colors.primary)
    .replace("{secondary}", colors.secondary);

  const isDarkHero = style !== "minimalista";
  const heroTextColor = isDarkHero ? "#ffffff" : "#111111";

  const socialLinks = socialMedia
    ? Object.entries(socialMedia)
        .filter(([, url]) => url)
        .map(
          ([platform, url]) =>
            `<a href="${escapeHtml(url!)}" target="_blank" rel="noopener noreferrer" style="color: ${colors.primary}; text-decoration: none; margin: 0 8px;">${capitalize(platform)}</a>`
        )
        .join("")
    : "";

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(seo.title)}</title>
  <meta name="description" content="${escapeHtml(seo.description)}">
  <meta name="keywords" content="${escapeHtml(seo.keywords.join(", "))}">
  <meta property="og:title" content="${escapeHtml(seo.ogTitle)}">
  <meta property="og:description" content="${escapeHtml(seo.ogDescription)}">
  <meta property="og:type" content="website">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: ${styleConfig.fontFamily};
      line-height: 1.6;
      color: #333;
      background: #ffffff;
    }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
    
    /* Hero */
    .hero {
      background: ${heroGradient};
      padding: 120px 0 100px;
      text-align: center;
      color: ${heroTextColor};
    }
    .hero h1 {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      margin-bottom: 16px;
      letter-spacing: -0.02em;
    }
    .hero p {
      font-size: 1.25rem;
      opacity: 0.9;
      max-width: 600px;
      margin: 0 auto 32px;
    }
    .hero-cta {
      display: inline-block;
      background: ${isDarkHero ? "#ffffff" : colors.primary};
      color: ${isDarkHero ? colors.primary : "#ffffff"};
      padding: 16px 32px;
      border-radius: ${styleConfig.borderRadius};
      text-decoration: none;
      font-weight: 600;
      font-size: 1.1rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .hero-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(0,0,0,0.15); }

    /* Benefits */
    .benefits { padding: 100px 0; background: #f9fafb; }
    .section-title {
      text-align: center;
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 60px;
      color: #111;
    }
    .benefits-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 32px;
    }
    .benefit-card {
      background: #ffffff;
      padding: 32px;
      border-radius: ${styleConfig.borderRadius};
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
      transition: box-shadow 0.2s;
    }
    .benefit-card:hover { box-shadow: 0 8px 25px rgba(0,0,0,0.1); }
    .benefit-card h3 { font-size: 1.25rem; margin-bottom: 8px; color: #111; }
    .benefit-card p { color: #666; }
    .benefit-icon {
      width: 48px; height: 48px;
      background: ${colors.primary}15;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      margin-bottom: 16px;
      color: ${colors.primary};
      font-size: 1.5rem;
    }

    /* Services */
    .services { padding: 100px 0; }
    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
    }
    .service-card {
      padding: 24px;
      border: 1px solid #e5e7eb;
      border-radius: ${styleConfig.borderRadius};
      transition: border-color 0.2s;
    }
    .service-card:hover { border-color: ${colors.primary}; }
    .service-card h3 { font-size: 1.1rem; margin-bottom: 8px; color: #111; }
    .service-card p { color: #666; font-size: 0.95rem; }

    /* About */
    .about { padding: 100px 0; background: #f9fafb; }
    .about-content { max-width: 700px; margin: 0 auto; text-align: center; }
    .about-content p { font-size: 1.1rem; color: #555; line-height: 1.8; }

    /* FAQ */
    .faq { padding: 100px 0; }
    .faq-list { max-width: 700px; margin: 0 auto; }
    .faq-item { border-bottom: 1px solid #e5e7eb; padding: 24px 0; }
    .faq-item h3 { font-size: 1.1rem; margin-bottom: 8px; color: #111; }
    .faq-item p { color: #666; }

    /* CTA Section */
    .cta-section {
      padding: 100px 0;
      background: ${colors.primary};
      text-align: center;
      color: #ffffff;
    }
    .cta-section h2 { font-size: 2.5rem; font-weight: 700; margin-bottom: 16px; }
    .cta-section p { font-size: 1.2rem; opacity: 0.9; margin-bottom: 32px; }
    .cta-button {
      display: inline-block;
      background: #ffffff;
      color: ${colors.primary};
      padding: 16px 32px;
      border-radius: ${styleConfig.borderRadius};
      text-decoration: none;
      font-weight: 600;
      font-size: 1.1rem;
      transition: transform 0.2s;
    }
    .cta-button:hover { transform: translateY(-2px); }

    /* Footer */
    .footer { padding: 60px 0 40px; background: #111; color: #aaa; text-align: center; }
    .footer-brand { font-size: 1.5rem; font-weight: 700; color: #fff; margin-bottom: 16px; }
    .footer-contact { margin: 16px 0; }
    .footer-contact a { color: ${colors.primary}; text-decoration: none; }
    .footer-social { margin: 16px 0; }
    .footer-copy { margin-top: 32px; font-size: 0.875rem; color: #666; }

    /* Responsive */
    @media (max-width: 768px) {
      .hero { padding: 80px 0 60px; }
      .benefits, .services, .about, .faq, .cta-section { padding: 60px 0; }
      .section-title { font-size: 1.75rem; margin-bottom: 40px; }
    }
  </style>
</head>
<body>
  <!-- Hero -->
  <section class="hero">
    <div class="container">
      <h1>${escapeHtml(content.hero.title)}</h1>
      <p>${escapeHtml(content.hero.subtitle)}</p>
      <a href="#contacto" class="hero-cta">${escapeHtml(content.hero.cta)}</a>
    </div>
  </section>

  <!-- Benefits -->
  <section class="benefits">
    <div class="container">
      <h2 class="section-title">${escapeHtml(content.benefits.title)}</h2>
      <div class="benefits-grid">
        ${content.benefits.items
          .map(
            (item) => `
        <div class="benefit-card">
          <div class="benefit-icon">★</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Services -->
  <section class="services">
    <div class="container">
      <h2 class="section-title">${escapeHtml(content.services.title)}</h2>
      <div class="services-grid">
        ${content.services.items
          .map(
            (item) => `
        <div class="service-card">
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- About -->
  <section class="about">
    <div class="container">
      <h2 class="section-title">${escapeHtml(content.about.title)}</h2>
      <div class="about-content">
        <p>${escapeHtml(content.about.description)}</p>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="faq">
    <div class="container">
      <h2 class="section-title">Preguntas Frecuentes</h2>
      <div class="faq-list">
        ${content.faq
          .map(
            (item) => `
        <div class="faq-item">
          <h3>${escapeHtml(item.question)}</h3>
          <p>${escapeHtml(item.answer)}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-section" id="contacto">
    <div class="container">
      <h2>${escapeHtml(content.cta.title)}</h2>
      <p>${escapeHtml(content.cta.subtitle)}</p>
      <a href="mailto:${escapeHtml(contact.email)}" class="cta-button">${escapeHtml(content.cta.buttonText)}</a>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <div class="footer-brand">${escapeHtml(businessName)}</div>
      <div class="footer-contact">
        ${contact.phone ? `<p>📞 ${escapeHtml(contact.phone)}</p>` : ""}
        ${contact.email ? `<p>✉️ <a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a></p>` : ""}
        ${contact.address ? `<p>📍 ${escapeHtml(contact.address)}</p>` : ""}
      </div>
      ${socialLinks ? `<div class="footer-social">${socialLinks}</div>` : ""}
      <div class="footer-copy">
        <p>© ${new Date().getFullYear()} ${escapeHtml(businessName)}. Todos los derechos reservados.</p>
        <p style="margin-top: 8px; font-size: 0.75rem;">Creado con WebForge AI</p>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m] ?? m);
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
