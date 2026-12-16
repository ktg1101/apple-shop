"use client"; import { Product } from "@/lib/catalog"; import { Button } from "@/components/ui/button"; import { useCart } from "@/components/cart/cart-provider";
export function AddToCart({product}:{product:Product}){const {addItem}=useCart();return <Button data-attr="add-to-cart" onClick={()=>addItem(product)} className="mt-8 w-full md:w-auto">Thêm vào giỏ hàng</Button>}
