// Personal data constants - centralized for easy updates
export const PERSONAL = {
  name: "Sebastián Calderón López",
  shortName: "Sebastián",
  email: "sebastiancalderonlopez@gmail.com",
  phone: "+52 662 496 4675",
  phoneRaw: "+526624964675",
  location: "Hermosillo, Sonora, MX",
  linkedin: "https://www.linkedin.com/in/sebasti%C3%A1n-calder%C3%B3n-calderon-l%C3%B3pez/",
  github: "https://github.com/SkyLBoy",
  cvUrl: process.env.PUBLIC_URL + "/assets/cv-sebastian-calderon.pdf",
  photoUrl: process.env.PUBLIC_URL + "/assets/profile.png",
  certificates: [
    {
      id: "intro-cybersecurity",
      title: {
        es: "Introducción a Ciberseguridad",
        en: "Introduction to Cybersecurity",
      },
      issuer: "Cisco",
      kind: "badge",
      date: "2026-12-11",
    },
    {
      id: "intro-packet-tracer",
      title: {
        es: "Introducción a Cisco Packet Tracer",
        en: "Introduction to Cisco Packet Tracer",
      },
      issuer: "Cisco Networking Academy",
      kind: "course",
      date: "2026-12-11",
    },
  ],
};
