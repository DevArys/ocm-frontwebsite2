import { productService } from "@/services/server/product.service";

export default async function sitemap() {
  const products = await productService.getAll();

  const productUrls = products.map((p) => ({
    url: `https://yourdomain.com/products/${p.customUrl}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: "https://yourdomain.com",
      lastModified: new Date(),
    },
    {
      url: "https://yourdomain.com/products",
      lastModified: new Date(),
    },
    ...productUrls,
  ];
}
