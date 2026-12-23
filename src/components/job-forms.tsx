"use client";

import { useState } from "react";

const forms = [
  {
    id: "en",
    label: "English",
    lang: "en",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSeUOdaf-vqcSt4ZU3ynlwgwu_9_8Ssd3pgTdz5n5JusYEbN0g/viewform",
    height: 3799,
  },
  {
    id: "hi",
    label: "हिन्दी",
    lang: "hi",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSegAxwD1r7jRsYNi2YzjA-CL70zGgF3U2rxdh2oDB7FnDnWFw/viewform",
    height: 2377,
  },
  {
    id: "mr",
    label: "मराठी",
    lang: "mr",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSc6B00Gc7mqZC0wZVZWH9c5zPzvECZvMBfeGSUO1hwwi-fYnA/viewform",
    height: 2357,
  },
] as const;

export function JobForms() {
  const [active, setActive] = useState<(typeof forms)[number]["id"]>("en");
  const current = forms.find((f) => f.id === active) ?? forms[0];

  return (
    <div>
      <div role="tablist" aria-label="Form language" className="flex flex-wrap gap-2">
        {forms.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            lang={f.lang}
            aria-selected={f.id === active}
            onClick={() => setActive(f.id)}
            className={`rounded-full border px-5 py-2 font-medium transition-colors ${
              f.id === active ? "border-transparent bg-ink text-white" : "border-line hover:bg-black/5"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm">
        Form not loading?{" "}
        <a href={current.url} target="_blank" rel="noopener noreferrer" className="link">
          Open it in a new tab
        </a>
        .
      </p>

      <iframe
        key={current.id}
        src={`${current.url}?embedded=true`}
        title={`Job application form (${current.label})`}
        loading="lazy"
        className="mt-4 w-full rounded-card border border-line bg-white"
        style={{ height: current.height }}
      >
        Loading…
      </iframe>
    </div>
  );
}
