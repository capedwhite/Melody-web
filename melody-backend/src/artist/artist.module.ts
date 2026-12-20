import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../users/entities/user.entity.js';
import { UsersModule } from '../users/users.module.js';
import { ArtistController } from './artist.controller.js';
import { ArtistService } from './artist.service.js';
import { Artist, ArtistSchema } from './entities/artist.entity.js';

@Module({
  imports: [
    UsersModule,
    MongooseModule.forFeature([
      { name: Artist.name, schema: ArtistSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [ArtistController],
  providers: [ArtistService],
})
export class ArtistModule {}
