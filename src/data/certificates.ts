export type Certificate = {
  title: string;
  issuer: string;
  period: string;
  credentialId: string;
  credentialUrl: string;
};

export const CERTIFICATES: Certificate[] = [
  {
    title: "React Native - The Practical Guide",
    issuer: "Academind",
    period: "Apr 2024",
    credentialId: "UC-887514a2-5353-4631-b0d2-9a5e16db4563",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-887514a2-5353-4631-b0d2-9a5e16db4563/"
  },
  {
    title: "Next.js Dev to Deployment",
    issuer: "Brad Traversy",
    period: "Jun 2023",
    credentialId: "UC-f1ad2cdd-498f-4403-807b-0e1079800c7f",
    credentialUrl: "https://ude.my/UC-f1ad2cdd-498f-4403-807b-0e1079800c7f"
  }
];
