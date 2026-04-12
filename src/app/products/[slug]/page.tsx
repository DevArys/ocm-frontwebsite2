import { productService } from "@/services/server/product.service";
import ProductDetailClient from "@/components/product/ProductDetailClient";
import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

/* ================= SEO ================= */
export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { slug } = await params;
  const product = await productService.getProductBySlug(slug);

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [
        product.images?.length
          ? `https://imindsbucket.s3.ap-south-1.amazonaws.com/${product.images[0]}`
          : "/images/cakep.webp",
      ],
    },
  };
};

/* ================= PAGE ================= */
const ProductDetailPage = async ({ params }: Props) => {
  const { slug } = await params;
  const product = await productService.getProductBySlug(slug);

  return <ProductDetailClient product={product} />;
};

export default ProductDetailPage;
