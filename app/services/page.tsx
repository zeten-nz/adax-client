import { servicesService } from "@/services/services.service";
import { ServiceLocation } from "@/types";

export const metadata = {
  title: "Xizmat markazlari",
  description: "Adax xizmat markazlari joylashuvi",
};

async function getServices(): Promise<ServiceLocation[]> {
  try {
    return await servicesService.getAll();
  } catch {
    return [];
  }
}

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">Xizmat markazlari</h1>
        <p className="mt-2 text-zinc-500">
          Adax xizmat va qollab-quvvatlash markazlarining joylashuvi
        </p>
      </div>

      {services.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-4xl">
            📍
          </div>
          <h3 className="mt-4 text-lg font-semibold text-zinc-800">Hozircha markaz yoq</h3>
          <p className="mt-2 text-sm text-zinc-500">Tez orada qoshiladi.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              {/* Map pin icon */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
                  📍
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-zinc-900 truncate">{service.name}</h3>
                  {service.region && (
                    <span className="mt-1 inline-flex items-center rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600">
                      {service.region}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {service.phone && (
                  <div className="flex items-center gap-2 text-sm text-zinc-600">
                    <svg className="h-4 w-4 text-indigo-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href={`tel:${service.phone}`} className="hover:text-indigo-600 transition-colors">
                      {service.phone}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <svg className="h-4 w-4 text-indigo-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-mono text-xs">
                    {service.lat.toFixed(4)}, {service.lng.toFixed(4)}
                  </span>
                </div>
              </div>

              <a
                href={`https://maps.google.com/?q=${service.lat},${service.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition-colors"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Xaritada korish
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
