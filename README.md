# Chân Trời Mới • Xanh Việt Nam 2027

Triển khai trên Cloudflare Workers với D1 lưu lời nhắn và R2 lưu ảnh. Thư mục dist có bản dựng sẵn. Giải nén toàn bộ, giữ các thư mục ẩn. Không chỉ tải dist/client lên hosting tĩnh.

## Cài lần đầu

Cài Node.js 24 và mở Terminal hoặc PowerShell tại thư mục chứa wrangler.json. Đăng nhập Cloudflare, bật R2 trên tài khoản của bạn và kiểm tra chi phí trước khi sử dụng.

    npx wrangler@4.92.0 login
    npx wrangler@4.92.0 d1 create xanh-wishes
    npx wrangler@4.92.0 r2 bucket create xanh-photos

Sao chép database_id từ kết quả tạo D1, thay chuỗi 00000000-0000-4000-8000-000000000000 trong wrangler.json. Giữ nguyên tên binding DB và BUCKET. Nếu đã có tài nguyên trùng tên, chọn tên mới và sửa database_name hoặc bucket_name tương ứng. Không cần bật truy cập công khai cho bucket.

    npx wrangler@4.92.0 d1 migrations apply DB --remote
    npx wrangler@4.92.0 deploy

Dùng URL workers.dev mà lệnh cuối trả về. Nếu được yêu cầu, đăng ký tên miền phụ workers.dev trong tài khoản. Gửi thử một lời ước kèm ảnh, mở link bằng thiết bị khác và kiểm tra sau 7 giây.

## Chỉnh sửa

Sửa app/page.tsx, app/globals.css, app/api/wall/route.ts hoặc thay public/yep.webp. Chạy npm ci rồi npm run build để tạo lại dist. Sau đó chạy npx wrangler@4.92.0 deploy từ thư mục gốc với cấu hình wrangler.json. Không tạo lại DB và bucket khi cập nhật.

## Lưu ý

Bản mới dùng dữ liệu riêng, không sao chép bài và ảnh của trang cũ. Bài hiện ngay, chưa có quản trị, kiểm duyệt hoặc giới hạn spam phía máy chủ. Trước khi chia sẻ rộng rãi nên đặt giới hạn yêu cầu cho POST /api/wall trên Cloudflare. Khi cần gỡ bài, tìm id trong bảng wishes trên D1, xóa dòng đúng id và ảnh cùng khóa trong R2 nếu có.
