import { Construction } from "lucide-react";
import SEO from "../components/SEO";
import { PAGE_META } from "../lib/seoMeta";

export default function BlogPage() {
  return (
    <section>
      <SEO meta={PAGE_META.blog} />
      <div className="mx-auto mt-14 md:mt-36 text-center max-w-6xl p-5">
        <h1 className="text-header-lg max-w-5xl mx-auto mb-10">Our Blog</h1>
        <span className="flex items-center justify-center text-center gap-2">Under Construction <Construction size={20} /></span>
      </div>
    </section>
  );
}