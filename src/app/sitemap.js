import { navigation } from "@/data/navigation";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap() {
  return navigation.map(({ href }) => ({ url: absoluteUrl(href) }));
}
