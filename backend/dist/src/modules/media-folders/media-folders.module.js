"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaFoldersModule = void 0;
const common_1 = require("@nestjs/common");
const media_folders_controller_1 = require("./media-folders.controller");
const media_folders_service_1 = require("./media-folders.service");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let MediaFoldersModule = class MediaFoldersModule {
};
exports.MediaFoldersModule = MediaFoldersModule;
exports.MediaFoldersModule = MediaFoldersModule = __decorate([
    (0, common_1.Module)({
        controllers: [media_folders_controller_1.MediaFoldersController],
        providers: [media_folders_service_1.MediaFoldersService, prisma_service_1.PrismaService],
        exports: [media_folders_service_1.MediaFoldersService],
    })
], MediaFoldersModule);
//# sourceMappingURL=media-folders.module.js.map