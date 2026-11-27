# App template

Runable copies this Bun and Turborepo project into each new sandbox.

The root package commands are the external contract:

- `bun run dev` starts the web app.
- `bun run dev:desktop` and `bun run dev:mobile` start platform clients.
- `bun run build` builds every package.
- `bun run start` starts or restarts the production server.
- `bun run stop` stops the production server.
- `bun run lint` and `bun run typecheck` validate the project.
- The `db:generate`, `db:migrate`, and `db:push` commands manage the database.

Deployment tools depend on these command names. Their implementations may change, but the names must remain stable.

The web package owns the API, database, and shared web interface. The mobile package is an Expo client. The desktop package is an Electron shell around the web app. Services use the fixed ports defined in `__ports.cjs`, and the web health endpoint is `/api/health`.

Secrets belong in the root `.env` file. Browser values must use the `VITE_` prefix. Commands prefixed with `internal:` are for template maintenance.

## Ethernyx дэлгүүрийг өөрчлөх

- `packages/web/src/web/lib/catalog.ts`: барааны нэр, үнэ, тайлбар, зургийн жагсаалт болон Instagram холбоос.
- `packages/web/public/images/ethernyx-*.webp`: чихэвчний зургууд. Загвар бүр гурван зурагтай.
- `packages/web/src/web/styles.css`: өнгө, хэмжээ, харагдах байдал.
- Сагс тухайн браузерт хадгалагдана. **Дансаар төлөх** товч `/checkout` хуудсыг нээнэ. Утас, хүргэлтийн хаяг хадгалагдсаны дараа банкны мэдээлэл болон гүйлгээний утга гарна. Дэлгүүр төлбөрийг банкны хуулгаас өөрөө шалгана.

## GitHub → Vercel

1. GitHub репогийн үндсэн хавтаст `vercel.json`, `package.json`, `bun.lock`, `.runable/` болон `packages/` зэрэгцэж байх ёстой. ZIP файлыг дангаар нь репод бүү байрлуул: задалсан файлуудыг commit/push хийнэ. `.env` файлыг GitHub-д оруулахгүй.
2. Vercel дээр **Add New → Project** дараад GitHub репогоо сонгоно. **Root Directory**-г репогийн үндсэн хавтас (`.`) хэвээр үлдээнэ. `packages/web` болгож болохгүй. Өмнө нь гараар хийсэн Build / Output / Install override байвал унтрааж, `vercel.json` тохиргоогоор build хийнэ.
3. **Deploy** дарна. Дансаар төлөх захиалга ажиллахын тулд доорх өгөгдлийн сан ба имэйлийн тохиргоог хийнэ. Сагс браузерт хадгалагдана.
4. `*.vercel.app` хаяг ажилласны дараа **Settings → Domains** хэсэгт `ethernyx.mn`-ээ нэмээд Vercel-ийн заасан DNS бичлэгийг домэйн бүртгэгч дээрээ оруулна. Домэйноо эзэмшдэг байх шаардлагатай.


### Банкны шилжүүлэг ба Gmail мэдэгдэл

1. Turso/libSQL сангийн `DATABASE_URL`, `DATABASE_AUTH_TOKEN`-ыг локал `.env` болон Vercel → **Settings → Environment Variables** (Production) хэсэгт тохируулна. `.env` файлыг GitHub-д оруулахгүй.
2. `RESEND_API_KEY` (Sending access), `CHECKOUT_EMAIL_FROM` (Resend дээр баталгаажсан илгээгч), `CHECKOUT_NOTIFICATION_EMAIL` (дэлгүүрийн мэдэгдэл авах Gmail) тохируулна. Админ хэсэг ба `CHECKOUT_ADMIN_PASSWORD` ашиглахгүй. Өмнөх хувилбарыг байрлуулж байсан бол Vercel-ээс хуучин хувьсагчийг хасна.
3. Зорилтот сан дээр `bun run --cwd packages/web db:migrate` ажиллуулаад шинэ хувилбарыг Vercel-д байрлуулна. Өмнөх ZIP-г ашигласан бол хуучин `packages/web/src/web/pages/admin-orders.tsx` файлыг репогоос хасна.
4. `/checkout` дээр утас, хаягаа хадгалсны дараа банкны мэдээлэл нээгдэнэ. Худалдан авагч **Шилжүүлэг хийсэн** дарахад захиалгын дугаар, дүн, бараа, утас, хаягийг зөвхөн тохируулсан Gmail рүү Resend-ээр явуулна. Энэ нь төлбөрийн баталгаа биш — хүргэлтээс өмнө банкны хуулгыг тулгана. Resend мэдэгдэл хүлээн авсан нь Gmail inbox-д орсны баталгаа биш.
5. Имэйл илгээхэд алдаа гарвал нэг захиалгаар 30 секундийн дараа дахин оролдож болно; 10 минут тутамд систем нийт 12 илгээх оролдлого зөвшөөрнө. Дахин мэдэгдэхдээ мөнгө давтан шилжүүлэх шаардлагагүй.
