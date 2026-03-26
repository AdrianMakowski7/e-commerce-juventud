import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { CartService } from './cart.service';
import { AddToCartDto, UpdateCartItemDto } from './dto/cart.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('cart')
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  // Add item to cart - REST standard endpoint
  @Post('items')
  @ApiOperation({ summary: 'Add item to cart (supports guest and authenticated users)' })
  @ApiQuery({ name: 'sessionId', required: false })
  async addToCart(@Body() addToCartDto: AddToCartDto, @Request() req) {
    const userId = req.user?.sub || null;
    return this.cartService.addToCart(userId, addToCartDto);
  }

  // Legacy endpoint for backward compatibility
  @Post('add')
  @ApiOperation({ summary: 'Add item to cart (legacy)' })
  @ApiQuery({ name: 'sessionId', required: false })
  async addToCartLegacy(@Body() addToCartDto: AddToCartDto, @Request() req) {
    const userId = req.user?.sub || null;
    return this.cartService.addToCart(userId, addToCartDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get cart (supports guest and authenticated users)' })
  @ApiQuery({ name: 'sessionId', required: false })
  async getCart(@Query('sessionId') sessionId: string, @Request() req) {
    const userId = req.user?.sub || null;
    return this.cartService.getCart(userId, sessionId);
  }

  // Update cart item - REST standard
  @Patch('items/:id')
  @ApiOperation({ summary: 'Update cart item quantity' })
  async updateCartItem(
    @Param('id') id: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ) {
    return this.cartService.updateCartItem(id, updateCartItemDto);
  }

  @Put('items/:id')
  @ApiOperation({ summary: 'Update cart item quantity (PUT)' })
  async updateCartItemPut(
    @Param('id') id: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ) {
    return this.cartService.updateCartItem(id, updateCartItemDto);
  }

  // Legacy endpoint
  @Put('item/:id')
  @ApiOperation({ summary: 'Update cart item (legacy)' })
  async updateCartItemLegacy(
    @Param('id') id: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ) {
    return this.cartService.updateCartItem(id, updateCartItemDto);
  }

  // Remove item from cart - REST standard
  @Delete('items/:id')
  @ApiOperation({ summary: 'Remove item from cart' })
  async removeFromCart(@Param('id') id: string) {
    return this.cartService.removeFromCart(id);
  }

  // Legacy endpoint
  @Delete('item/:id')
  @ApiOperation({ summary: 'Remove item from cart (legacy)' })
  async removeFromCartLegacy(@Param('id') id: string) {
    return this.cartService.removeFromCart(id);
  }

  // Clear cart - REST standard
  @Delete()
  @ApiOperation({ summary: 'Clear all items from cart' })
  @ApiQuery({ name: 'sessionId', required: false })
  async clearCart(@Query('sessionId') sessionId: string, @Request() req) {
    const userId = req.user?.sub || null;
    return this.cartService.clearCart(userId, sessionId);
  }

  // Legacy endpoint
  @Delete('clear')
  @ApiOperation({ summary: 'Clear cart (legacy)' })
  @ApiQuery({ name: 'sessionId', required: false })
  async clearCartLegacy(@Query('sessionId') sessionId: string, @Request() req) {
    const userId = req.user?.sub || null;
    return this.cartService.clearCart(userId, sessionId);
  }

  @Post('merge')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Merge guest cart with user cart after login' })
  async mergeGuestCart(@Query('sessionId') sessionId: string, @Request() req) {
    return this.cartService.mergeGuestCart(req.user.sub, sessionId);
  }
}
