import Link from "next/link";
import { PhotoSlot } from "./photo-slot";
import { servicePhotos } from "@/lib/photos";
import type { Service } from "@/lib/services";
import { site, telLink } from "@/lib/site";

/** Services as rows. The first two (nursing and elderly care) are the main services and get more room. */
export function ServiceList({ services, headingLevel: Heading = "h3" }: { services: Service[]; headingLevel?: "h2" | "h3" }) {
  return (
    <>
      <ul className="border-t border-line">
        {services.map((s, i) => {
          const lead = i < 2;
          const photo = servicePhotos[s.slug];
          return (
            <li key={s.slug} className="border-b border-line">
              <Link
                href={`/services/${s.slug}`}
                className={`group -mx-3 flex items-start gap-4 rounded-card border border-transparent px-3 hover:border-leaf active:bg-mist lg:gap-6 ${lead ? "py-8" : "py-4"}`}
              >
                {photo?.src && <PhotoSlot photo={photo} sizes="160px" className="aspect-[4/3] w-24 shrink-0 lg:w-40" />}
                <div className="grid flex-1 gap-2 lg:grid-cols-12 lg:gap-6">
                  <div className="lg:col-span-7">
                    <Heading className={`underline-offset-4 group-hover:underline ${lead ? "text-h3" : "text-base"} text-leaf`}>
                      {s.name}
                    </Heading>
                    <p className="mt-1 max-w-[65ch]">{s.short}</p>
                  </div>
                  <p className="text-sm lg:col-span-5 lg:pt-1">{s.shifts.join(", ")}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6">
        Not sure what you need? Call{" "}
        <a href={telLink} className="link whitespace-nowrap tabular-nums">
          {site.phoneDisplay}
        </a>{" "}
        and we&apos;ll help you decide.
      </p>
    </>
  );
}
