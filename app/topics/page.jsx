import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getCatalog, isLocalHost } from "../../lib/practice.js";
import TopicsCatalog from "../components/TopicsCatalog.jsx";

export const metadata = { title: "Practice" };

export default async function Topics() {
  if (!isLocalHost((await headers()).get("host"))) notFound();
  return <TopicsCatalog catalog={await getCatalog()} />;
}
