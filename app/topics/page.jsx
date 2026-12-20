import { getCatalog } from "../../lib/practice.js";
import TopicsCatalog from "../components/TopicsCatalog.jsx";

export const dynamic = "force-dynamic";
export const metadata = { title: "Practice" };

export default async function Topics() {
  return <TopicsCatalog catalog={await getCatalog()} />;
}
