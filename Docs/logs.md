2026-08-24T16:59:22.924978223Z up to date, audited 928 packages in 3s
2026-08-24T16:59:22.924986322Z 
2026-08-24T16:59:22.92506034Z 169 packages are looking for funding
2026-08-24T16:59:22.925104401Z   run `npm fund` for details
2026-08-24T16:59:23.054593801Z 
2026-08-24T16:59:23.054609526Z 12 vulnerabilities (5 moderate, 7 high)
2026-08-24T16:59:23.054611046Z 
2026-08-24T16:59:23.054613063Z To address issues that do not require attention, run:
2026-08-24T16:59:23.054614459Z   npm audit fix
2026-08-24T16:59:23.054615794Z 
2026-08-24T16:59:23.054617285Z To address all issues (including breaking changes), run:
2026-08-24T16:59:23.054618974Z   npm audit fix --force
2026-08-24T16:59:23.054620267Z 
2026-08-24T16:59:23.054621898Z Run `npm audit` for details.
2026-08-24T16:59:23.970476192Z Loaded Prisma config from prisma.config.ts.
2026-08-24T16:59:23.97048847Z 
2026-08-24T16:59:24.048967972Z Prisma schema loaded from prisma/schema.prisma.
2026-08-24T16:59:24.369834114Z 
2026-08-24T16:59:24.369849638Z ✔ Generated Prisma Client (v7.9.1) to ./node_modules/@prisma/client in 202ms
2026-08-24T16:59:24.369851391Z 
2026-08-24T16:59:24.369852868Z Start by importing your Prisma Client (See: https://pris.ly/d/importing-client)
2026-08-24T16:59:24.36985411Z 
2026-08-24T16:59:24.369855353Z 
2026-08-24T16:59:24.516625547Z 
2026-08-24T16:59:24.516646178Z > backend@0.0.1 build
2026-08-24T16:59:24.516648096Z > nest build
2026-08-24T16:59:24.516649478Z 
2026-08-24T16:59:29.555093681Z Loaded Prisma config from prisma.config.ts.
2026-08-24T16:59:29.555101108Z 
2026-08-24T16:59:29.634293128Z Prisma schema loaded from prisma/schema.prisma.
2026-08-24T16:59:29.636970506Z Datasource "db": PostgreSQL database "neondb", schema "public" at "ep-snowy-pine-ayt1r796.c-5.us-east-2.aws.neon.tech"
2026-08-24T16:59:30.843652538Z 
2026-08-24T16:59:30.843670923Z 2 migrations found in prisma/migrations
2026-08-24T16:59:30.843672309Z 
2026-08-24T16:59:31.750460857Z 
2026-08-24T16:59:31.750597433Z No pending migrations to apply.
2026-08-24T16:59:33.076285948Z ==> Uploading build...
2026-08-24T16:59:41.654927985Z ==> Uploaded in 5.1s. Compression took 3.5s
2026-08-24T16:59:41.659567036Z ==> Build successful 🎉
2026-08-24T16:59:42.517478921Z ==> Deploying...
2026-08-24T16:59:42.623734219Z ==> Setting WEB_CONCURRENCY=1 by default, based on available CPUs in the instance
2026-08-24T17:00:07.639690638Z ==> Running 'npm run start:prod'
2026-08-24T17:00:08.853282062Z 
2026-08-24T17:00:08.853321133Z > backend@0.0.1 start:prod
2026-08-24T17:00:08.853328273Z > node dist/main
2026-08-24T17:00:08.853331303Z 
2026-08-24T17:00:17.035772259Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [NestFactory] Starting Nest application...
2026-08-24T17:00:17.834490011Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] PrismaModule dependencies initialized +799ms
2026-08-24T17:00:17.834510252Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] PassportModule dependencies initialized +0ms
2026-08-24T17:00:17.834520772Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] MulterModule dependencies initialized +0ms
2026-08-24T17:00:17.835171767Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] ConfigHostModule dependencies initialized +1ms
2026-08-24T17:00:17.835228858Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] ThrottlerModule dependencies initialized +0ms
2026-08-24T17:00:17.835297249Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] JwtModule dependencies initialized +0ms
2026-08-24T17:00:17.836708631Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] ConfigModule dependencies initialized +1ms
2026-08-24T17:00:17.836790523Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] ServiceRequestsModule dependencies initialized +0ms
2026-08-24T17:00:17.838450761Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] CategoriesModule dependencies initialized +2ms
2026-08-24T17:00:17.838834769Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] AppModule dependencies initialized +0ms
2026-08-24T17:00:17.840349364Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] UsersModule dependencies initialized +2ms
2026-08-24T17:00:17.840368294Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] BookingsModule dependencies initialized +0ms
2026-08-24T17:00:17.840437355Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] ReviewsModule dependencies initialized +0ms
2026-08-24T17:00:17.840448356Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] NotificationsModule dependencies initialized +0ms
2026-08-24T17:00:17.840512417Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] SupportModule dependencies initialized +0ms
2026-08-24T17:00:17.840712672Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] UploadsModule dependencies initialized +0ms
2026-08-24T17:00:17.840750153Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] PaymentsModule dependencies initialized +0ms
2026-08-24T17:00:17.840806784Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] ServicesModule dependencies initialized +0ms
2026-08-24T17:00:17.840859885Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] AdminModule dependencies initialized +0ms
2026-08-24T17:00:17.841029919Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] HelpersModule dependencies initialized +0ms
2026-08-24T17:00:17.841144951Z [Nest] 85  - 08/24/2026, 5:00:17 PM     LOG [InstanceLoader] AuthModule dependencies initialized +1ms
2026-08-24T17:00:18.334010677Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] AppController {/api}: +492ms
2026-08-24T17:00:18.336861461Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/health, GET} route +3ms
2026-08-24T17:00:18.336963354Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] AuthController {/api/auth}: +0ms
2026-08-24T17:00:18.337512116Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/auth/register, POST} route +1ms
2026-08-24T17:00:18.337796962Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/auth/verify-email, POST} route +0ms
2026-08-24T17:00:18.338064459Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/auth/login, POST} route +0ms
2026-08-24T17:00:18.338342935Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/auth/google, POST} route +1ms
2026-08-24T17:00:18.338656472Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/auth/logout, POST} route +0ms
2026-08-24T17:00:18.338859407Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/auth/refresh, POST} route +0ms
2026-08-24T17:00:18.339086852Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/auth/forgot-password, POST} route +0ms
2026-08-24T17:00:18.339323907Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/auth/reset-password, POST} route +1ms
2026-08-24T17:00:18.339666365Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/auth/me, GET} route +0ms
2026-08-24T17:00:18.339740417Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] UsersController {/api/users}: +0ms
2026-08-24T17:00:18.340050373Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/users/me, GET} route +0ms
2026-08-24T17:00:18.3403246Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/users/profile, PUT} route +1ms
2026-08-24T17:00:18.340559295Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/users, DELETE} route +0ms
2026-08-24T17:00:18.34078047Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/users/addresses, POST} route +0ms
2026-08-24T17:00:18.341978937Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/users/addresses, GET} route +0ms
2026-08-24T17:00:18.341998388Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/users/addresses/:id, GET} route +1ms
2026-08-24T17:00:18.342002108Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/users/addresses/:id, PUT} route +0ms
2026-08-24T17:00:18.342004958Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/users/addresses/:id, DELETE} route +0ms
2026-08-24T17:00:18.342008318Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] HelpersController {/api/helpers}: +0ms
2026-08-24T17:00:18.342010958Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/helpers, GET} route +0ms
2026-08-24T17:00:18.342608582Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/helpers/profile, GET} route +1ms
2026-08-24T17:00:18.342777625Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/helpers/:id, GET} route +0ms
2026-08-24T17:00:18.342953209Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/helpers/profile, PUT} route +0ms
2026-08-24T17:00:18.343233005Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/helpers/documents, POST} route +1ms
2026-08-24T17:00:18.343246496Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] UploadsController {/api/uploads}: +0ms
2026-08-24T17:00:18.343516282Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/uploads, POST} route +0ms
2026-08-24T17:00:18.343546913Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] CategoriesController {/api/categories}: +0ms
2026-08-24T17:00:18.343769798Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/categories, GET} route +0ms
2026-08-24T17:00:18.343979402Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/categories/:id, GET} route +0ms
2026-08-24T17:00:18.344025063Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] ServicesController {/api/services}: +0ms
2026-08-24T17:00:18.344269319Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/services, GET} route +1ms
2026-08-24T17:00:18.344422812Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/services/:id, PUT} route +0ms
2026-08-24T17:00:18.344574056Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/services/:id, DELETE} route +0ms
2026-08-24T17:00:18.34477236Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/services/requests, POST} route +0ms
2026-08-24T17:00:18.344935034Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/services/requests, GET} route +0ms
2026-08-24T17:00:18.345084987Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/services/:id, GET} route +1ms
2026-08-24T17:00:18.345142069Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] BookingsController {/api/bookings}: +0ms
2026-08-24T17:00:18.345338753Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/bookings, POST} route +0ms
2026-08-24T17:00:18.345494857Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/bookings, GET} route +0ms
2026-08-24T17:00:18.34565042Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/bookings/:id, GET} route +0ms
2026-08-24T17:00:18.345781583Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/bookings/:id, PUT} route +0ms
2026-08-24T17:00:18.345964427Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/bookings/:id, DELETE} route +0ms
2026-08-24T17:00:18.433144979Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] PaymentsController {/api/payments}: +87ms
2026-08-24T17:00:18.433488057Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/payments/create, POST} route +1ms
2026-08-24T17:00:18.433691561Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/payments/verify, POST} route +0ms
2026-08-24T17:00:18.434016038Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/payments/history, GET} route +0ms
2026-08-24T17:00:18.434139541Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] ReviewsController {/api/reviews}: +1ms
2026-08-24T17:00:18.434593731Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/reviews, POST} route +0ms
2026-08-24T17:00:18.434811247Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/reviews/:helperId, GET} route +0ms
2026-08-24T17:00:18.434869848Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] NotificationsController {/api/notifications}: +0ms
2026-08-24T17:00:18.435230356Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/notifications, GET} route +1ms
2026-08-24T17:00:18.43541302Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/notifications/read, PUT} route +0ms
2026-08-24T17:00:18.435445601Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] SupportController {/api/support}: +0ms
2026-08-24T17:00:18.435627135Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/support, POST} route +0ms
2026-08-24T17:00:18.435757688Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/support, GET} route +0ms
2026-08-24T17:00:18.435796609Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RoutesResolver] AdminController {/api/admin}: +0ms
2026-08-24T17:00:18.436059305Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/stats, GET} route +0ms
2026-08-24T17:00:18.436243089Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/users, GET} route +1ms
2026-08-24T17:00:18.436449404Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/bookings, GET} route +0ms
2026-08-24T17:00:18.437522658Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/tickets, GET} route +1ms
2026-08-24T17:00:18.437970178Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/service-requests, GET} route +0ms
2026-08-24T17:00:18.437991698Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/service-requests/:id/review, PUT} route +0ms
2026-08-24T17:00:18.438125681Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/categories, GET} route +1ms
2026-08-24T17:00:18.438268014Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/categories, POST} route +0ms
2026-08-24T17:00:18.438471259Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/categories/:id, PUT} route +0ms
2026-08-24T17:00:18.438647153Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/categories/:id, DELETE} route +0ms
2026-08-24T17:00:18.438791846Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/helpers, GET} route +0ms
2026-08-24T17:00:18.438978351Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/services, POST} route +0ms
2026-08-24T17:00:18.439211366Z [Nest] 85  - 08/24/2026, 5:00:18 PM     LOG [RouterExplorer] Mapped {/api/admin/helpers/:id/verify, PUT} route +1ms
2026-08-24T17:00:19.734448726Z [Nest] 85  - 08/24/2026, 5:00:19 PM     LOG [NestApplication] Nest application successfully started +1295ms
2026-08-24T17:00:19.737076605Z [Nest] 85  - 08/24/2026, 5:00:19 PM     LOG [Bootstrap] 🚀 Server running at http://localhost:3000/api
2026-08-24T17:00:19.737096665Z [Nest] 85  - 08/24/2026, 5:00:19 PM     LOG [Bootstrap] 📚 Swagger docs at http://localhost:3000/api/docs
2026-08-24T17:00:23.699559086Z ==> Your service is live 🎉
2026-08-24T17:00:23.887648832Z ==> 
2026-08-24T17:00:24.944670888Z ==> ///////////////////////////////////////////////////////////
2026-08-24T17:00:24.9472823Z ==> 
2026-08-24T17:00:24.95064645Z ==> Available at your primary URL https://helpers-webs.onrender.com
2026-08-24T17:00:24.953050458Z ==> 
2026-08-24T17:00:24.955833564Z ==> ///////////////////////////////////////////////////////////