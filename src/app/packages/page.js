import PackageBrowser from "@/components/PackageBrowser";
export default async function Page({ searchParams }) {
  const { category = "" } = await searchParams;
  return <PackageBrowser key={category} category={category} />;
}
