
"use client";

import Link from "next/link";
import { Product } from "@/lib/catalog";
import { ProductArt } from "./product-art";
import { formatVnd } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";
import { analyticsEvent } from "@/lib/analytics";

export function ProductCard({ product, listName, position }: { product: Product; listName?: string; position?: number }) {
  const { addItem } = useCart();

  const trackProductClick = () => {
    analyticsEvent("product_clicked", {
      product_id: product.id,
      product_name: product.name,
      product_category: product.category,
      product_price: product.price,
      product_slug: product.slug,
      list_name: listName,
      position,
    });
  };

  return (
    <article className="group">
      <Link
        href={`/products/${product.slug}`}
        onClick={trackProductClick}
        data-attr={`product-card-${product.id}`}
      >
        <ProductArt
          product={product}
          className="h-64 transition-transform duration-500 group-hover:-translate-y-1"
        />
      </Link>

      <div className="px-1 pt-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-[#6e6e73]">
              {product.category}
            </p>

            <Link
              href={`/products/${product.slug}`}
              onClick={trackProductClick}
              className="mt-1 block text-lg font-semibold"
            >
              {product.name}
            </Link>
          </div>

          {product.badge && (
            <span className="rounded-full bg-[#ffefe8] px-2 py-1 text-[11px] font-medium text-[#bf4800]">
              {product.badge}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-[#6e6e73]">
          Từ {formatVnd(product.price)}
        </p>

        <Button
          onClick={() => addItem(product)}
          data-attr="add-to-cart"
          variant="secondary"
          size="sm"
          className="mt-4"
        >
          Thêm vào giỏ
        </Button>
      </div>
    </article>
  );
}
