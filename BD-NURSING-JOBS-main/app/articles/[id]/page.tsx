import DetailView from "../../components/DetailView";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DetailView table="articles" id={id} crumb="আর্টিকেল" back="/articles" />;
}
