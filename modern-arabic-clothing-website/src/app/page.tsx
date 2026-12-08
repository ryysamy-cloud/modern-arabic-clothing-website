import { getStoreData } from "@/lib/queries";
import { Storefront } from "@/components/Storefront";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getStoreData();
  return (
    <Storefront products={data.products} governorates={data.governorates} />
  );
}
