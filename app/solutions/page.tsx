import type { Metadata } from "next";
import { SolutionsClient } from "@/components/SolutionsClient";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Browse PW-Surge websites, business software and automations by outcome, industry or solution.",
};

export default async function SolutionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const initialQuery = typeof params.q === "string" ? params.q : "";
  const initialGroup = typeof params.group === "string" ? params.group : "";
  const initialType = typeof params.type === "string" ? params.type : "";

  return (
    <SolutionsClient
      initialQuery={initialQuery}
      initialGroup={initialGroup}
      initialType={initialType}
    />
  );
}
