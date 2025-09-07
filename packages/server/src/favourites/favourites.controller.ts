import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { FavouritesService } from './favourites.service';

@Controller('favourites')
export class FavouritesController {
  constructor(private readonly favouritesService: FavouritesService) {}

  @Get()
  getFavourites(@Query('userId') userId: string) {
    return this.favouritesService.getFavouritesByUser(userId);
  }

  @Post('toggle')
  toggleFavourite(@Body() body: { userId: string; hotelId: string }): {
    favourite: boolean;
  } {
    const favourite = this.favouritesService.toggleFavourite(
      body.userId,
      body.hotelId,
    );
    return { favourite };
  }
}
