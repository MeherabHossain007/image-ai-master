import { useQuery } from "@tanstack/react-query";
import { InferResponseType } from "hono";

import { client } from "@/lib/hono";

export type ResponseType = InferResponseType<
  (typeof client.api.projects.templates)["$get"],
  200
>;

interface UseGetTemplatesProps {
  page: string;
  limit: string;
}

export const useGetTemplates = ({ page, limit }: UseGetTemplatesProps) => {
  const query = useQuery<ResponseType, Error>({
    queryKey: ["templates", { page, limit }],
    queryFn: async () => {
      const response = await client.api.projects.templates.$get({
        query: {
          page,
          limit,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch templates");
      }

      return response.json();
    },
  });

  return query;
};
