import { notFound, redirect } from "next/navigation";

export default async function PreviousPlayground({ params }) {
  const { slug } = await params;
  if (slug !== "photo-sharing-feed") notFound();
  redirect("/playground");
}
