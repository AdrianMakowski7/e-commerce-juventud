"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_module_1 = require("./common/prisma/prisma.module");
const auth_module_1 = require("./modules/auth/auth.module");
const products_module_1 = require("./modules/products/products.module");
const categories_module_1 = require("./modules/categories/categories.module");
const orders_module_1 = require("./modules/orders/orders.module");
const payments_module_1 = require("./modules/payments/payments.module");
const cart_module_1 = require("./modules/cart/cart.module");
const statistics_module_1 = require("./modules/statistics/statistics.module");
const upload_module_1 = require("./modules/upload/upload.module");
const coupons_module_1 = require("./modules/coupons/coupons.module");
const content_module_1 = require("./modules/content/content.module");
const media_module_1 = require("./modules/media/media.module");
const media_folders_module_1 = require("./modules/media-folders/media-folders.module");
const seo_module_1 = require("./modules/seo/seo.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            products_module_1.ProductsModule,
            categories_module_1.CategoriesModule,
            orders_module_1.OrdersModule,
            payments_module_1.PaymentsModule,
            cart_module_1.CartModule,
            statistics_module_1.StatisticsModule,
            upload_module_1.UploadModule,
            coupons_module_1.CouponsModule,
            content_module_1.ContentModule,
            media_module_1.MediaModule,
            media_folders_module_1.MediaFoldersModule,
            seo_module_1.SeoModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map