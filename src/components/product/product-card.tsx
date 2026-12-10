"use client";
import Link from "next/link"; 
import { Product } from "@/lib/catalog"; 
import { ProductArt } from "./product-art"; 
import { formatVnd } from "@/lib/utils"; 
import { Button } from "@/components/ui/button"; 
import { useCart } from "@/components/cart/cart-provider";
import { analyticsEvent } from "@/lib/analytics";

function ProductCard({ product }) {
  return (
    <div
      onClick={() => {
        analyticsEvent("product_clicked", {
          product_id: product.id,
          product_name: product.name,
          product_category: product.category,
          product_price: product.price,
        });
      }}
    >
      <h3>{product.name}</h3>
      <p>{product.price}</p>
    </div>
  );
}