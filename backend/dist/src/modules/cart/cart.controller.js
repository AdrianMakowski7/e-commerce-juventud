"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const cart_service_1 = require("./cart.service");
const cart_dto_1 = require("./dto/cart.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let CartController = class CartController {
    constructor(cartService) {
        this.cartService = cartService;
    }
    async addToCart(addToCartDto, req) {
        const userId = req.user?.sub || null;
        return this.cartService.addToCart(userId, addToCartDto);
    }
    async addToCartLegacy(addToCartDto, req) {
        const userId = req.user?.sub || null;
        return this.cartService.addToCart(userId, addToCartDto);
    }
    async getCart(sessionId, req) {
        const userId = req.user?.sub || null;
        return this.cartService.getCart(userId, sessionId);
    }
    async updateCartItem(id, updateCartItemDto) {
        return this.cartService.updateCartItem(id, updateCartItemDto);
    }
    async updateCartItemPut(id, updateCartItemDto) {
        return this.cartService.updateCartItem(id, updateCartItemDto);
    }
    async updateCartItemLegacy(id, updateCartItemDto) {
        return this.cartService.updateCartItem(id, updateCartItemDto);
    }
    async removeFromCart(id) {
        return this.cartService.removeFromCart(id);
    }
    async removeFromCartLegacy(id) {
        return this.cartService.removeFromCart(id);
    }
    async clearCart(sessionId, req) {
        const userId = req.user?.sub || null;
        return this.cartService.clearCart(userId, sessionId);
    }
    async clearCartLegacy(sessionId, req) {
        const userId = req.user?.sub || null;
        return this.cartService.clearCart(userId, sessionId);
    }
    async mergeGuestCart(sessionId, req) {
        return this.cartService.mergeGuestCart(req.user.sub, sessionId);
    }
};
exports.CartController = CartController;
__decorate([
    (0, common_1.Post)('items'),
    (0, swagger_1.ApiOperation)({ summary: 'Add item to cart (supports guest and authenticated users)' }),
    (0, swagger_1.ApiQuery)({ name: 'sessionId', required: false }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [cart_dto_1.AddToCartDto, Object]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "addToCart", null);
__decorate([
    (0, common_1.Post)('add'),
    (0, swagger_1.ApiOperation)({ summary: 'Add item to cart (legacy)' }),
    (0, swagger_1.ApiQuery)({ name: 'sessionId', required: false }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [cart_dto_1.AddToCartDto, Object]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "addToCartLegacy", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get cart (supports guest and authenticated users)' }),
    (0, swagger_1.ApiQuery)({ name: 'sessionId', required: false }),
    __param(0, (0, common_1.Query)('sessionId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "getCart", null);
__decorate([
    (0, common_1.Patch)('items/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update cart item quantity' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, cart_dto_1.UpdateCartItemDto]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "updateCartItem", null);
__decorate([
    (0, common_1.Put)('items/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update cart item quantity (PUT)' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, cart_dto_1.UpdateCartItemDto]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "updateCartItemPut", null);
__decorate([
    (0, common_1.Put)('item/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update cart item (legacy)' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, cart_dto_1.UpdateCartItemDto]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "updateCartItemLegacy", null);
__decorate([
    (0, common_1.Delete)('items/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remove item from cart' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "removeFromCart", null);
__decorate([
    (0, common_1.Delete)('item/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remove item from cart (legacy)' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "removeFromCartLegacy", null);
__decorate([
    (0, common_1.Delete)(),
    (0, swagger_1.ApiOperation)({ summary: 'Clear all items from cart' }),
    (0, swagger_1.ApiQuery)({ name: 'sessionId', required: false }),
    __param(0, (0, common_1.Query)('sessionId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "clearCart", null);
__decorate([
    (0, common_1.Delete)('clear'),
    (0, swagger_1.ApiOperation)({ summary: 'Clear cart (legacy)' }),
    (0, swagger_1.ApiQuery)({ name: 'sessionId', required: false }),
    __param(0, (0, common_1.Query)('sessionId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "clearCartLegacy", null);
__decorate([
    (0, common_1.Post)('merge'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Merge guest cart with user cart after login' }),
    __param(0, (0, common_1.Query)('sessionId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "mergeGuestCart", null);
exports.CartController = CartController = __decorate([
    (0, swagger_1.ApiTags)('cart'),
    (0, common_1.Controller)('cart'),
    __metadata("design:paramtypes", [cart_service_1.CartService])
], CartController);
//# sourceMappingURL=cart.controller.js.map