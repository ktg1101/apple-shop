export type Category = "MacBook" | "Mac mini" | "Mac Studio" | "Phụ kiện";
export type Product = { id: string; slug: string; name: string; category: Category; price: number; tagline: string; description: string; finish: string; specs: string[]; badge?: string; tone: "silver" | "midnight" | "space" | "blue" };
export const products: Product[] = [
 { id:"mbp-14-m4",slug:"macbook-pro-14-m4",name:"MacBook Pro 14\"",category:"MacBook",price:41990000,tagline:"Sức mạnh vượt chuẩn.",description:"Hiệu năng linh hoạt cho những ý tưởng lớn nhất của bạn.",finish:"Space Black",specs:["Apple M4 chip","16GB unified memory","512GB SSD storage"],badge:"Mới",tone:"space" },
 { id:"mba-13-m3",slug:"macbook-air-13-m3",name:"MacBook Air 13\"",category:"MacBook",price:27990000,tagline:"Nhẹ. Nhanh. Bầu trời rộng mở.",description:"Chiếc laptop mỏng nhẹ nhất cho công việc mỗi ngày.",finish:"Midnight",specs:["Apple M3 chip","8GB unified memory","256GB SSD storage"],tone:"midnight" },
 { id:"mini-m4",slug:"mac-mini-m4",name:"Mac mini",category:"Mac mini",price:15990000,tagline:"Kích thước mới. Sức mạnh lớn.",description:"Một cỗ máy nhỏ gọn dành cho góc làm việc đầy tham vọng.",finish:"Silver",specs:["Apple M4 chip","16GB unified memory","256GB SSD storage"],badge:"Mới",tone:"silver" },
 { id:"studio-m2",slug:"mac-studio-m2-ultra",name:"Mac Studio",category:"Mac Studio",price:52990000,tagline:"Sức mạnh để sáng tạo.",description:"Hiệu năng cấp độ studio trong thiết kế tối giản.",finish:"Silver",specs:["Apple M2 Ultra chip","64GB unified memory","1TB SSD storage"],tone:"silver" },
 { id:"keyboard",slug:"magic-keyboard-touch-id",name:"Magic Keyboard",category:"Phụ kiện",price:4490000,tagline:"Chạm vào cảm hứng.",description:"Bàn phím không dây với Touch ID nhanh và an toàn.",finish:"White",specs:["Touch ID","USB-C rechargeable","Vietnamese layout"],tone:"silver" },
 { id:"ssd",slug:"sandisk-extreme-ssd",name:"SanDisk Extreme SSD",category:"Phụ kiện",price:3290000,tagline:"Mang tốc độ theo bạn.",description:"Ổ SSD di động bền bỉ cho những dự án lớn.",finish:"Black",specs:["1TB capacity","USB-C","Up to 1,050MB/s"],tone:"space" }
];
export const categories: { name: Category; description: string; href: string; tone: Product["tone"] }[] = [
 {name:"MacBook",description:"Di động cho mọi ý tưởng.",href:"/shop?category=MacBook",tone:"midnight"}, {name:"Mac mini",description:"Một máy Mac nhỏ gọn.",href:"/shop?category=Mac%20mini",tone:"silver"}, {name:"Mac Studio",description:"Sức mạnh cấp studio.",href:"/shop?category=Mac%20Studio",tone:"space"}, {name:"Phụ kiện",description:"Hoàn thiện không gian làm việc.",href:"/shop?category=Phụ%20kiện",tone:"blue"}
];
export function getProduct(slug: string) { return products.find((product) => product.slug === slug); }
