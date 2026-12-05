import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} uses the information you share through this website.`,
  alternates: { canonical: "/privacy" },
};

// NOTE: This is a plain-language starting point, not legal advice.
// Have it reviewed against India's Digital Personal Data Protection Act before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" crumbs={[{ href: "/privacy", label: "Privacy policy" }]} />
      <section className="mx-auto max-w-3xl px-5 py-14">
        <div className="grid gap-8 text-lg">
          <div>
            <h2 className="text-2xl text-ink">What we collect</h2>
            <p className="mt-2 text-ink-soft">
              When you book a service, we collect your name, phone number, city, locality and any details you choose to
              share about your requirement. When you register for a job, we collect the details in the registration
              form, such as your name, phone number, the jobs you want, experience, languages and where you live.
            </p>
          </div>
          <div>
            <h2 className="text-2xl text-ink">How we use it</h2>
            <p className="mt-2 text-ink-soft">
              We use booking details only to contact you about your requirement and arrange staff. We use job
              registration details only to contact you about suitable jobs and to share your work profile with families
              considering you for a job. We do not sell your information.
            </p>
          </div>
          <div>
            <h2 className="text-2xl text-ink">How long we keep it</h2>
            <p className="mt-2 text-ink-soft">
              We keep your details for as long as they are needed for these purposes. You can ask us to delete them at
              any time.
            </p>
          </div>
          <div>
            <h2 className="text-2xl text-ink">Your choices</h2>
            <p className="mt-2 text-ink-soft">
              To see, correct or delete your details, call or WhatsApp us on {site.phoneDisplay}
              {site.email ? ` or email ${site.email}` : ""}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
