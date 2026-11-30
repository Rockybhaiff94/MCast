export default function StructuredData() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MCast",
    url: "https://www.mcast.fun",
    description:
      "MCast connects YouTube streamers with their Minecraft servers, displaying live streaming status on in-game nametags.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.mcast.fun/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MCast",
    url: "https://www.mcast.fun",
    logo: "https://www.mcast.fun/assets/mcast-logo.png",
    sameAs: ["https://github.com/Rockybhaiff94/MCast"],
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "MCast LiveStatus",
    alternateName: ["MCast", "LiveStatus"],
    url: "https://www.mcast.fun",
    applicationCategory: "GameApplication, UtilitiesApplication",
    operatingSystem: "Paper 1.21+, Java 21+",
    description:
      "A high-performance Minecraft Paper server plugin that displays real-time YouTube live streaming status on player nametags with automated chat announcements and zero-credential linking.",
    softwareVersion: "1.0.0",
    downloadUrl:
      "https://github.com/Rockybhaiff94/MCast/releases/download/Minecraft/Mcast.livestatus.jar",
    fileFormat: "application/java-archive",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Organization",
      name: "MCast Team",
      url: "https://www.mcast.fun",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does MCast do?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MCast connects your YouTube Live stream directly to your Minecraft server, showing a non-destructive LIVE indicator beside your in-game nametag and broadcasting announcements in chat whenever you stream Minecraft.",
        },
      },
      {
        "@type": "Question",
        name: "Can players link their own channel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Players can run /link youtube or /mcast link in-game to receive a secure linking link and connect their YouTube account via centralized OAuth at mcast.fun.",
        },
      },
      {
        "@type": "Question",
        name: "Can admins manage channel links?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Administrators have full control with commands like /mcast authorize, /mcast unlink, and /mcast reload to manage authorized streamers and plugin configurations.",
        },
      },
      {
        "@type": "Question",
        name: "Will it work with other name-tag plugins?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. MCast supports native Paper scoreboard teams as well as PlaceholderAPI expansion (%livestatus_live%, %livestatus_suffix%), allowing integration with TAB, NameTagEdit, and custom scoreboard managers.",
        },
      },
      {
        "@type": "Question",
        name: "Does it need YouTube credentials?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No! MCast features centralized OAuth managed at mcast.fun. Server administrators do not need Google Cloud accounts, YouTube API keys, or complicated port forwarding.",
        },
      },
      {
        "@type": "Question",
        name: "Where do I get the latest version?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can download the latest official release JAR directly from mcast.fun or the official GitHub releases page at https://github.com/Rockybhaiff94/MCast/releases/latest.",
        },
      },
    ],
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Install and Setup MCast on a Minecraft Paper Server",
    description:
      "Step-by-step instructions to install the MCast YouTube livestreaming status plugin on a Paper 1.21+ Minecraft server.",
    totalTime: "PT5M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Download the Plugin JAR",
        text: "Download the latest Mcast.livestatus.jar file from the official release page.",
        url: "https://www.mcast.fun/#download",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Add to Server Plugins Folder",
        text: "Place Mcast.livestatus.jar into your Minecraft server's plugins/ directory.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Start or Restart Server",
        text: "Restart your Minecraft server to let the plugin generate the default configuration files.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Link YouTube Channel",
        text: "Have players or admins run /mcast link or /link youtube in-game and complete authorization via mcast.fun.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
    </>
  );
}

