import { Injectable } from '@nestjs/common';

interface Favourite {
  userId: string;
  hotelId: string;
}

@Injectable()
export class FavouritesService {
  private favourites: Favourite[] = [];

  getFavouritesByUser(userId: string): string[] {
    return this.favourites
      .filter((f) => f.userId === userId)
      .map((f) => f.hotelId);
  }

  toggleFavourite(userId: string, hotelId: string): boolean {
    const existingIndex = this.favourites.findIndex(
      (f) => f.userId === userId && f.hotelId === hotelId,
    );

    if (existingIndex >= 0) {
      // remove
      this.favourites.splice(existingIndex, 1);
      return false;
    } else {
      // add
      this.favourites.push({ userId, hotelId });
      return true;
    }
  }
}
