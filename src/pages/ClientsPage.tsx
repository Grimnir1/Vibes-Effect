import SEO from "../components/SEO";
import { PAGE_META } from "../lib/seoMeta";

export default function ClientsPage() {
  return (
    <div>
      <SEO meta={PAGE_META.clients} />
      <h1>Clients Page</h1>
      <p>This is the clients page of our application.</p>
    </div>
  );
}