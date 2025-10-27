import { useQuery } from "@tanstack/react-query";
import { authenticateUser, getCurrentUser } from "./auth.api";

export const authKeys = {
  auth: ["auth"] as const,
};

export function useAuth() {
  return useQuery({
    queryKey: authKeys.auth,
    queryFn: async () => {
      const response = await authenticateUser();
      return response || null;
    },
  });
}

export function useProfileDetails() {
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const response = await getCurrentUser();
      return response || null;
    },
  });
}
