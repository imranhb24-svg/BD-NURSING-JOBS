import DetailView from "../../components/DetailView";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DetailView table="news" id={id} crumb="নিউজ" back="/news" />;
}
