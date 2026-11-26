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
- Сагс тухайн браузерт хадгалагдана. Instagram товч профайл руу хөтөлнө; сайт төлбөр эсвэл захиалга хүлээн авахгүй.

## GitHub → Vercel

1. GitHub репогийн үндсэн хавтаст `vercel.json`, `package.json`, `bun.lock`, `.runable/` болон `packages/` зэрэгцэж байх ёстой. ZIP файлыг дангаар нь репод бүү байрлуул: задалсан файлуудыг commit/push хийнэ. `.env` файлыг GitHub-д оруулахгүй.
2. Vercel дээр **Add New → Project** дараад GitHub репогоо сонгоно. **Root Directory**-г репогийн үндсэн хавтас (`.`) хэвээр үлдээнэ. `packages/web` болгож болохгүй. Өмнө нь гараар хийсэн Build / Output / Install override байвал унтрааж, `vercel.json` тохиргоогоор build хийнэ.
3. **Deploy** дарна. Одоогийн дэлгүүр нь статик тул Vercel дээр ажиллуулахад нууц түлхүүр, өгөгдлийн сан, орчны хувьсагч хэрэггүй. Сагс браузерт хадгалагдана.
4. `*.vercel.app` хаяг ажилласны дараа **Settings → Domains** хэсэгт `ethernyx.mn`-ээ нэмээд Vercel-ийн заасан DNS бичлэгийг домэйн бүртгэгч дээрээ оруулна. Домэйноо эзэмшдэг байх шаардлагатай.
