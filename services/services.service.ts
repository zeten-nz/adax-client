import api from "@/lib/api";
import { ServiceLocation } from "@/types";

interface ApiServicesResponse {
  data: { services: ServiceLocation[] };
  message: string;
}

export const servicesService = {
  getAll: async (opts?: { region?: string; lat?: number; lng?: number }): Promise<ServiceLocation[]> => {
    const params = new URLSearchParams();
    if (opts?.region) params.append("region", opts.region);
    if (opts?.lat != null) params.append("lat", String(opts.lat));
    if (opts?.lng != null) params.append("lng", String(opts.lng));
    const query = params.toString();
    const { data } = await api.get<ApiServicesResponse>(`/services${query ? `?${query}` : ""}`);
    return data.data.services;
  },
};
