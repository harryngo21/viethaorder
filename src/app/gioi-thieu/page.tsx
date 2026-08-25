import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Giới thiệu",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-4xl">Vì sao có trang này</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-[var(--ink)]/85">
        <p>
          Mình là {site.creator.name}, review sản phẩm trên TikTok{" "}
          <a className="underline decoration-[var(--accent)] underline-offset-4" href={site.creator.tiktok}>
            {site.creator.handle}
          </a>
          . Video ngắn dễ xem, nhưng khó tìm lại đúng món và đúng link mua.
        </p>
        <p>
          {site.name} là nơi gom lại: từng sản phẩm mình đã dùng, xếp theo danh mục, kèm video
          review và link trên các sàn. Trang không phải shop tự bán — bạn mua trực tiếp trên
          Shopee, Lazada, TikTok Shop hoặc Tiki.
        </p>
        <p>
          Review là trải nghiệm cá nhân. Giá, voucher và tồn kho thay đổi theo ngày. Nếu link
          affiliate, mình có thể nhận hoa hồng khi bạn mua — không làm tăng giá bạn trả.
        </p>
      </div>
    </main>
  );
}
