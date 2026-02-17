export interface Link {
  label: string;
  url: string;
  icon?: string;
  preview?: string;
  type?: 'primary' | 'secondary' | string;
}

export const links: Link[] = [
  { label: "Portfolio", url: "https://kou.sozo", icon: "🌐", type: "primary" },
  { label: "GitHub @fk0u", url: "https://github.com/fk0u", icon: "⭐" },
  { label: "LinkedIn", url: "https://linkedin.com/in/alghani", icon: "💼" },
  { label: "Instagram @kou.sozo", url: "https://instagram.com/kou.sozo", icon: "📸" },
  { label: "WhatsApp", url: "https://wa.me/6281234567890", icon: "💬" }, // Placeholder number

];
