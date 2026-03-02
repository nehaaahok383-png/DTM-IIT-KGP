import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { CreateOrderRequest } from "@shared/schema";

export function useCreateOrder() {
  return useMutation({
    mutationFn: async (data: CreateOrderRequest) => {
      const res = await fetch(api.orders.create.path, {
        method: api.orders.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to create order");
      }
      
      return api.orders.create.responses[201].parse(await res.json());
    },
  });
}

export function useUploadFile() {
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      
      const res = await fetch(api.files.upload.path, {
        method: api.files.upload.method,
        body: formData,
      });
      
      if (!res.ok) {
        throw new Error("Failed to upload screenshot");
      }
      
      return api.files.upload.responses[200].parse(await res.json());
    },
  });
}
