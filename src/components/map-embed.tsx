"use client";

import { useState } from "react";
import { BrandIcon } from "./brand-icon";

/**
 * Google's map pulls in about 1.4 MB of scripts, so it only loads when someone
 * asks for it. "Open in Google Maps" works straight away either way.
 */
export function MapEmbed({ query, city, mapsUrl }: { query: string; city: string; mapsUrl: string }) {
  const [show, setShow] = useState(false);
  return (
    <section aria-label="Map of our service area" className="relative">
      {show ? (
        <iframe
          title={`Map of ${city}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
          className="block h-[420px] w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="relative grid min-h-[340px] place-items-center overflow-hidden bg-panel px-5 pb-24 pt-10 sm:min-h-[400px]">
          <div aria-hidden="true" className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:44px_44px]" />
          <div aria-hidden="true" className="blue-glow absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2" />
          <div className="relative flex flex-col items-center gap-3 text-center">
            <BrandIcon name="location" size={44} />
            <p className="heading text-xl text-white">We come to you across {city}</p>
            <div className="mt-1 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => setShow(true)} className="btn btn-line">
                Show the map
              </button>
              <a href={mapsUrl} target="_blank" rel="noopener" className="btn btn-wax">
                <BrandIcon name="google-maps" size={24} />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      )}
      {show && (
        <a href={mapsUrl} target="_blank" rel="noopener" className="btn btn-wax absolute right-4 top-4 z-10 shadow-lg">
          <BrandIcon name="google-maps" size={24} />
          Open in Google Maps
        </a>
      )}
    </section>
  );
}
