"use client";

import { useRouter } from "next/navigation";
import { Loader, TriangleAlert } from "lucide-react";

import { usePaywall } from "@/features/subscriptions/hooks/use-paywall";

import {
  ResponseType,
  useGetTemplates,
} from "@/features/projects/api/use-get-templates";
import { useCreateProject } from "@/features/projects/api/use-create-project";

import { TemplateCard } from "./template-card";

export const TemplatesSection = () => {
  const { shouldBlock, triggerPaywall } = usePaywall();
  const router = useRouter();
  const mutation = useCreateProject();

  const { data, isLoading, isError } = useGetTemplates({
    page: "1",
    limit: "6",
  });

  const onClick = (template: ResponseType["data"][0]) => {
    if (template.isPro && shouldBlock) {
      triggerPaywall();
      return;
    }

    mutation.mutate(
      {
        name: template.name || "Untitled project",
        json: template.json,
        width: template.width,
        height: template.height,
      },
      {
        onSuccess: ({ data }) => {
          router.push(`/editor/${data.id}`);
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold" style={{ color: "#470364" }}>
            Professional Templates
          </h2>
        </div>
        <div className="flex items-center justify-center h-64">
          <Loader className="size-8 animate-spin text-[#470364]" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold" style={{ color: "#470364" }}>
            Professional Templates
          </h2>
        </div>
        <div className="flex flex-col gap-y-4 items-center justify-center h-64">
          <TriangleAlert className="size-8 text-red-500" />
          <p className="text-sm text-muted-foreground">
            Failed to load templates
          </p>
        </div>
      </div>
    );
  }

  if (!data || data.data.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold" style={{ color: "#470364" }}>
            Professional Templates
          </h2>
        </div>
        <div className="flex flex-col gap-y-4 items-center justify-center h-64">
          <p className="text-sm text-muted-foreground">No templates found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2" style={{ color: "#470364" }}>
          Professional Templates
        </h2>
        <p className="text-gray-600 text-lg">
          Start with a professionally designed template and customize it to your
          needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.data.map((template: ResponseType["data"][0]) => (
          <TemplateCard
            key={template.id}
            imageSrc={template.thumbnailUrl || "/placeholder.svg"}
            title={template.name || "Untitled"}
            width={template.width}
            height={template.height}
            isPro={template.isPro}
            onClick={() => onClick(template)}
            disabled={mutation.isPending}
          />
        ))}
      </div>
    </div>
  );
};
