import { areaGroups, nearbyAreasNote } from "@/lib/site";

/** Airoli side of Navi Mumbai is on the Trans-Harbour line, so it is drawn as a branch. */
const branchStations = ["Airoli", "Ghansoli", "Kopar Khairane"];

function Line({ label, stations }: { label: string; stations: readonly string[] }) {
  return (
    <ul aria-label={label} className="flex flex-col lg:flex-row lg:flex-wrap lg:gap-y-4">
      {stations.map((s) => (
        <li
          key={s}
          className="relative border-l-2 border-leaf pb-3 pl-6 leading-none text-ink last:border-transparent last:pb-0 lg:min-w-32 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-4 lg:pt-4"
        >
          <span aria-hidden="true" className="absolute -left-[7px] top-0 h-3 w-3 rounded-full border-2 border-leaf bg-white lg:-top-[7px] lg:left-0" />
          {s}
        </li>
      ))}
    </ul>
  );
}

/** Where we work, drawn like a local-train route map. Data: `areaGroups` in lib/site.ts. */
export function RouteMap() {
  const lines = areaGroups.filter((g) => g.label !== "Also in Mumbai");
  const also = areaGroups.find((g) => g.label === "Also in Mumbai");
  return (
    <>
      <div>
        {lines.map((g) => {
          const all: readonly string[] = g.localities;
          const main = all.filter((s) => !branchStations.includes(s));
          const branch = all.filter((s) => branchStations.includes(s));
          return (
            <div key={g.label} className="grid gap-4 border-t border-line py-6 lg:grid-cols-12 lg:gap-6">
              <h3 className="text-h3 lg:col-span-12">{g.label}</h3>
              <div className="lg:col-span-12">
                <Line label={`${g.label} areas`} stations={main} />
                {branch.length > 0 && (
                  <div className="mt-6 lg:ml-24">
                    <p className="mb-3 text-sm">Branch: Airoli side</p>
                    <Line label={`${g.label} Airoli branch areas`} stations={branch} />
                  </div>
                )}
                <p className="mt-3 text-sm">{nearbyAreasNote}</p>
              </div>
            </div>
          );
        })}
      </div>
      {also && (
        <p className="border-t border-line pt-6">
          {also.label}: {also.localities.join(", ")} {nearbyAreasNote}.
        </p>
      )}
    </>
  );
}
