// Pages légales — extraites de la collection CMS Framer « Legal Detail ».
import type { RichBlock } from "@/content/types"

export type LegalPage = {
  slug: string
  title: string
  lastUpdated: string
  content: RichBlock[]
}

export const legalPages: LegalPage[] = [
  {
    slug: "privacy-policy",
    title: "Privacy policy",
    lastUpdated: "Last updated: July 13, 2025",
    content: [
      {
        tag: "h3",
        children: [
          {
            text: "1. Information we collect",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "We collect both personal and non-personal information to provide a better experience for our users.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• Personal information (if submitted):",
            bold: true,
          },
          {
            text: " This includes your name, email address, or any other details you choose to provide when filling out contact forms or reaching out to us directly. We only collect this information when you voluntarily submit it.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• Usage data:",
            bold: true,
          },
          {
            text: " When you browse our site, we automatically collect certain technical information such as your browser type, IP address, time spent on pages, referring/exit pages, and general usage patterns. This data is typically collected through cookies, analytics tools, or similar technologies to help us understand how visitors interact with our site.",
          },
        ],
      },
      {
        tag: "h3",
        children: [
          {
            text: "2. How we use your information",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "We use the information we collect in the following ways:",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• To respond to inquiries:",
            bold: true,
          },
          {
            text: " If you contact us, we use your submitted information to respond to your message or request. This may include follow-up communication based on your needs.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• To Improve our website:",
            bold: true,
          },
          {
            text: " Usage data helps us identify areas where we can enhance the design, performance, or content of our site to offer a smoother and more enjoyable experience.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• For analytics and insights:",
            bold: true,
          },
          {
            text: " We may analyze visitor behavior and engagement trends using third-party tools. This data helps us understand how users navigate the site, what content is most useful, and where improvements can be made.",
          },
        ],
      },
      {
        tag: "h3",
        children: [
          {
            text: "3. Sharing your information",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "We respect your privacy and take data security seriously.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• We do ",
          },
          {
            text: "not",
            bold: true,
          },
          {
            text: " sell, rent, or trade your personal data with any third parties.\n• Your information is only shared if required by law, or when necessary to protect our legal rights or comply with a legal obligation.\n• In rare cases, we may work with trusted third-party service providers (e.g., email or analytics platforms), but these parties are obligated to use your information only as necessary to provide their services and must comply with privacy standards.",
          },
        ],
      },
      {
        tag: "h3",
        children: [
          {
            text: "4. Cookies",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "Cookies are small files stored on your device that help improve your experience on our site.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• We use cookies to remember user preferences, analyze site traffic, and customize content.\n• These cookies help us deliver a more tailored experience based on your previous interactions with our website.\n• You have the option to disable or delete cookies at any time through your browser settings. Please note that disabling cookies may impact certain features or functionality.",
          },
        ],
      },
      {
        tag: "h3",
        children: [
          {
            text: "5. Third-Party Links",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "Our website may include links to external websites for your convenience or reference.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• These third-party sites are not governed by our privacy policy, and we are not responsible for the content, practices, or privacy policies of those websites.\n• We recommend reviewing the privacy policies of any external sites you choose to visit before sharing personal information with them.",
          },
        ],
      },
      {
        tag: "h3",
        children: [
          {
            text: "6. Your Rights",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "Your privacy matters, and depending on your region, you may have specific rights regarding your personal data.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• These rights may include accessing the information we hold about you, requesting updates or corrections, or asking us to delete your data entirely.\n• If you’d like to exercise any of these rights or have questions about how your information is handled, feel free to contact us directly.\n• We will make every effort to respond to your request promptly and in accordance with applicable data protection laws.",
          },
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms",
    lastUpdated: "Last updated: July 13, 2025",
    content: [
      {
        tag: "h3",
        children: [
          {
            text: "1. Information we collect",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "We collect both personal and non-personal information to provide a better experience for our users.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• Personal information (if submitted):",
            bold: true,
          },
          {
            text: " This includes your name, email address, or any other details you choose to provide when filling out contact forms or reaching out to us directly. We only collect this information when you voluntarily submit it.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• Usage data:",
            bold: true,
          },
          {
            text: " When you browse our site, we automatically collect certain technical information such as your browser type, IP address, time spent on pages, referring/exit pages, and general usage patterns. This data is typically collected through cookies, analytics tools, or similar technologies to help us understand how visitors interact with our site.",
          },
        ],
      },
      {
        tag: "h3",
        children: [
          {
            text: "2. How we use your information",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "We use the information we collect in the following ways:",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• To respond to inquiries:",
            bold: true,
          },
          {
            text: " If you contact us, we use your submitted information to respond to your message or request. This may include follow-up communication based on your needs.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• To Improve our website:",
            bold: true,
          },
          {
            text: " Usage data helps us identify areas where we can enhance the design, performance, or content of our site to offer a smoother and more enjoyable experience.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• For analytics and insights:",
            bold: true,
          },
          {
            text: " We may analyze visitor behavior and engagement trends using third-party tools. This data helps us understand how users navigate the site, what content is most useful, and where improvements can be made.",
          },
        ],
      },
      {
        tag: "h3",
        children: [
          {
            text: "3. Sharing your information",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "We respect your privacy and take data security seriously.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• We do ",
          },
          {
            text: "not",
            bold: true,
          },
          {
            text: " sell, rent, or trade your personal data with any third parties.\n• Your information is only shared if required by law, or when necessary to protect our legal rights or comply with a legal obligation.\n• In rare cases, we may work with trusted third-party service providers (e.g., email or analytics platforms), but these parties are obligated to use your information only as necessary to provide their services and must comply with privacy standards.",
          },
        ],
      },
      {
        tag: "h3",
        children: [
          {
            text: "4. Cookies",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "Cookies are small files stored on your device that help improve your experience on our site.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• We use cookies to remember user preferences, analyze site traffic, and customize content.\n• These cookies help us deliver a more tailored experience based on your previous interactions with our website.\n• You have the option to disable or delete cookies at any time through your browser settings. Please note that disabling cookies may impact certain features or functionality.",
          },
        ],
      },
      {
        tag: "h3",
        children: [
          {
            text: "5. Third-Party Links",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "Our website may include links to external websites for your convenience or reference.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• These third-party sites are not governed by our privacy policy, and we are not responsible for the content, practices, or privacy policies of those websites.\n• We recommend reviewing the privacy policies of any external sites you choose to visit before sharing personal information with them.",
          },
        ],
      },
      {
        tag: "h3",
        children: [
          {
            text: "6. Your Rights",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "Your privacy matters, and depending on your region, you may have specific rights regarding your personal data.",
          },
        ],
      },
      {
        tag: "p",
        children: [
          {
            text: "• These rights may include accessing the information we hold about you, requesting updates or corrections, or asking us to delete your data entirely.\n• If you’d like to exercise any of these rights or have questions about how your information is handled, feel free to contact us directly.\n• We will make every effort to respond to your request promptly and in accordance with applicable data protection laws.",
          },
        ],
      },
    ],
  },
]

export const getLegalPage = (slug: string) => legalPages.find((p) => p.slug === slug)
