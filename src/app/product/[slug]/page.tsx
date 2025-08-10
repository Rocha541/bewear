import { eq } from "drizzle-orm";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Header } from "@/components/common/header";
import { db } from "@/db";
import { productTable, productVariantTable } from "@/db/schema";

interface ProductVariantProps {
  params: Promise<{ slug: string }>;
}
const ProductvariantPage = async ({ params }: ProductVariantProps) => {
  const { slug } = await params;
  const productVariant = await db.query.productVariantTable.findFirst({
    where: eq(productVariantTable.slug, slug),
    with: {
      product: true,
    },
  });
  if (!productVariant) {
    return notFound();
  }
    const likelyProducts = await db.query.productTable.findMany({
    where: eq(productTable.categoryId, productVariant.product.categoryId),
    with: {
      variants: true,
    },
  });

  return (
    <>
      <Header />
      <div className="flex-col-space-y-6 flex">
        
        <div className="h-[300px] w-full relative rounded-3xl">
          <Image
         src={productVariant.imageUrl}
         
         alt={productVariant.id}
         fill
         className="object-cover"
      
          />
          <div className="px-5">
            <VariantSelector variants={productVariant.product.variants}
          </div>
        </div>


        
      </div>
    </>
  );
};

export default ProductvariantPage;
