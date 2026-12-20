import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { isLocalHost } from "../../../../../lib/practice.js";

export default async function PreviousPlayground({ params }) {
  if (!isLocalHost((await headers()).get("host"))) notFound();
  const { slug } = await params;
  if (slug !== "photo-sharing-feed") notFound();
  redirect("/playground");
}
