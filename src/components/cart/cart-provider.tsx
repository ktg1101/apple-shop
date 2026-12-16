"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Product } from "@/lib/catalog";
import { analyticsEvent } from "@/lib/analytics";
type CartItem = Pick<Product,"id"|"name"|"slug"|"price"|"tone"> & { quantity: number };
type CartContextType = { items: CartItem[]; addItem: (product: Product) => void; removeItem: (id:string) => void; updateQuantity: (id:string, quantity:number) => void; count:number; total:number };
const CartContext = createContext<CartContextType | null>(null);
export function CartProvider({children}:{children:React.ReactNode}) { const [items,setItems] = useState<CartItem[]>([]); useEffect(()=>{const saved=localStorage.getItem("northern-cart");if(saved)setItems(JSON.parse(saved));},[]); useEffect(()=>localStorage.setItem("northern-cart",JSON.stringify(items)),[items]); const value=useMemo(()=>({items,addItem:(p:Product)=>{setItems(c=>{const existing=c.find(i=>i.id===p.id);return existing?c.map(i=>i.id===p.id?{...i,quantity:i.quantity+1}:i):[...c,{id:p.id,name:p.name,slug:p.slug,price:p.price,tone:p.tone,quantity:1}]});analyticsEvent("add_to_cart",{product_id:p.id,product_name:p.name,product_category:p.category,price:p.price,value:p.price,quantity:1});},removeItem:(id:string)=>setItems(c=>c.filter(i=>i.id!==id)),updateQuantity:(id:string,quantity:number)=>setItems(c=>quantity<1?c.filter(i=>i.id!==id):c.map(i=>i.id===id?{...i,quantity}:i)),count:items.reduce((n,i)=>n+i.quantity,0),total:items.reduce((n,i)=>n+i.quantity*i.price,0)}),[items]); return <CartContext.Provider value={value}>{children}</CartContext.Provider>; }
export function useCart(){ const context=useContext(CartContext);if(!context)throw new Error("useCart must be used inside CartProvider");return context; }
