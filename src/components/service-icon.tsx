import { Baby, CookingPot, HeartHandshake, Stethoscope, TestTube, type LucideProps } from "lucide-react";

const map: Record<string, React.ComponentType<LucideProps>> = {
  "nursing-patient-care": Stethoscope,
  "elderly-bedridden-care": HeartHandshake,
  "baby-care-nanny": Baby,
  "maid-cook-domestic-help": CookingPot,
  "home-lab-sample-collection": TestTube,
};

export function ServiceIcon({ slug, ...props }: { slug: string } & LucideProps) {
  const Icon = map[slug] ?? HeartHandshake;
  return <Icon aria-hidden="true" {...props} />;
}
