# Việt Hà Order

Trang giới thiệu sản phẩm đã dùng và review trên TikTok [@hoangviethaa](https://www.tiktok.com/@hoangviethaa). Tên miền: [viethaorder.store](https://viethaorder.store).

## Chạy local

Cần Node.js 20+.

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Thêm sản phẩm

Sửa `src/data/catalog.ts`:

1. Thêm object vào `products`.
2. `category` phải khớp `slug` trong `categories`.
3. `tiktokVideoId` lấy từ URL video: `https://www.tiktok.com/@hoangviethaa/video/VIDEO_ID`.
4. `buyLinks` điền URL affiliate/sàn thật (Shopee, Lazada, TikTok Shop, Tiki).

Sản phẩm hiện tại là **dữ liệu mẫu** để xem giao diện.

## Deploy

Gắn domain `viethaorder.store` trên Vercel, Netlify hoặc host Node hỗ trợ Next.js.
