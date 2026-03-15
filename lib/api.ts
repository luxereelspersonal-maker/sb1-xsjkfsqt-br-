import { PricingRequest, Enquiry, CEOCallBooking, ApiResponse, ApiListResponse } from '@/lib/types';

const API_BASE_URL = '/api';

async function handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || `API error: ${response.status}`);
  }
  return response.json();
}

async function handleListResponse<T>(response: Response): Promise<ApiListResponse<T>> {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || `API error: ${response.status}`);
  }
  return response.json();
}

export const pricingRequestsApi = {
  getAll: async (limit = 10, offset = 0, status?: string) => {
    const params = new URLSearchParams({
      limit: limit.toString(),
      offset: offset.toString(),
      ...(status && { status }),
    });
    const response = await fetch(`${API_BASE_URL}/pricing-requests?${params}`);
    return handleListResponse<PricingRequest>(response);
  },

  getById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/pricing-requests/${id}`);
    return handleResponse<PricingRequest>(response);
  },

  create: async (data: Omit<PricingRequest, 'id' | 'created_at' | 'status'>) => {
    const response = await fetch(`${API_BASE_URL}/pricing-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<PricingRequest>(response);
  },

  update: async (id: string, data: Partial<PricingRequest>) => {
    const response = await fetch(`${API_BASE_URL}/pricing-requests/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<PricingRequest>(response);
  },

  delete: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/pricing-requests/${id}`, {
      method: 'DELETE',
    });
    return handleResponse<null>(response);
  },
};

export const enquiriesApi = {
  getAll: async (limit = 10, offset = 0, status?: string) => {
    const params = new URLSearchParams({
      limit: limit.toString(),
      offset: offset.toString(),
      ...(status && { status }),
    });
    const response = await fetch(`${API_BASE_URL}/enquiries?${params}`);
    return handleListResponse<Enquiry>(response);
  },

  getById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/enquiries/${id}`);
    return handleResponse<Enquiry>(response);
  },

  create: async (data: Omit<Enquiry, 'id' | 'created_at' | 'status'>) => {
    const response = await fetch(`${API_BASE_URL}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<Enquiry>(response);
  },

  update: async (id: string, data: Partial<Enquiry>) => {
    const response = await fetch(`${API_BASE_URL}/enquiries/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<Enquiry>(response);
  },

  delete: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/enquiries/${id}`, {
      method: 'DELETE',
    });
    return handleResponse<null>(response);
  },
};

export const ceoCallBookingsApi = {
  getAll: async (limit = 10, offset = 0, status?: string) => {
    const params = new URLSearchParams({
      limit: limit.toString(),
      offset: offset.toString(),
      ...(status && { status }),
    });
    const response = await fetch(`${API_BASE_URL}/ceo-call-bookings?${params}`);
    return handleListResponse<CEOCallBooking>(response);
  },

  getById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/ceo-call-bookings/${id}`);
    return handleResponse<CEOCallBooking>(response);
  },

  create: async (data: Omit<CEOCallBooking, 'id' | 'created_at'>) => {
    const response = await fetch(`${API_BASE_URL}/ceo-call-bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<CEOCallBooking>(response);
  },

  update: async (id: string, data: Partial<CEOCallBooking>) => {
    const response = await fetch(`${API_BASE_URL}/ceo-call-bookings/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<CEOCallBooking>(response);
  },

  delete: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/ceo-call-bookings/${id}`, {
      method: 'DELETE',
    });
    return handleResponse<null>(response);
  },
};
