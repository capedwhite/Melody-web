import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserRole } from '../users/entities/user.entity.js';
import { UsersService } from '../users/users.service.js';
import { CreateArtistDto } from './dto/create-artist.dto.js';
import { UpdateArtistDto } from './dto/update-artist.dto.js';
import { Artist, VerificationStatus } from './entities/artist.entity.js';

type StoredArtist = {
  _id: Types.ObjectId;
  user_id: Types.ObjectId;
  artist_name: string;
  bio?: string;
  genre?: string;
  social_links?: Record<string, string>;
  verification_status: VerificationStatus;
};

@Injectable()
export class ArtistService {
  constructor(
    @InjectModel(Artist.name) private readonly artistModel: Model<Artist>,
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly usersService: UsersService,
  ) {}

  async create(createArtistDto: CreateArtistDto) {
    const user = await this.usersService.create({
      username: createArtistDto.username,
      email: createArtistDto.email,
      password: createArtistDto.password,
      profile_image: createArtistDto.profile_image,
      role: UserRole.ARTIST,
    });

    try {
      const artist = await this.artistModel.create({
        user_id: new Types.ObjectId(user.user_id),
        artist_name: createArtistDto.artist_name,
        bio: createArtistDto.bio ?? '',
        genre: createArtistDto.genre ?? '',
        social_links: createArtistDto.social_links ?? {},
        verification_status: VerificationStatus.PENDING,
      });

      return {
        ...this.toPublic(artist.toObject()),
        user,
      };
    } catch (error) {
      await this.usersService.remove(user.user_id);
      this.rethrowDuplicate(error);
    }
  }

  async findAll() {
    const artists = await this.artistModel.find().lean();
    return artists.map((artist) => this.toPublic(artist));
  }

  async findOne(id: string) {
    const artist = await this.artistModel
      .findById(this.toObjectId(id, 'Artist'))
      .lean();
    if (!artist) {
      throw new NotFoundException(`Artist ${id} not found`);
    }
    return this.toPublic(artist);
  }

  async update(id: string, updateArtistDto: UpdateArtistDto) {
    const changes: Record<string, unknown> = {};

    if (updateArtistDto.artist_name !== undefined) {
      changes.artist_name = updateArtistDto.artist_name;
    }
    if (updateArtistDto.bio !== undefined) {
      changes.bio = updateArtistDto.bio;
    }
    if (updateArtistDto.genre !== undefined) {
      changes.genre = updateArtistDto.genre;
    }
    if (updateArtistDto.social_links !== undefined) {
      changes.social_links = updateArtistDto.social_links;
    }
    if (updateArtistDto.verification_status !== undefined) {
      changes.verification_status = updateArtistDto.verification_status;
    }

    if (Object.keys(changes).length === 0) {
      return this.findOne(id);
    }

    const artist = await this.artistModel
      .findByIdAndUpdate(this.toObjectId(id, 'Artist'), changes, {
        new: true,
        runValidators: true,
      })
      .lean();

    if (!artist) {
      throw new NotFoundException(`Artist ${id} not found`);
    }
    return this.toPublic(artist);
  }

  async remove(id: string) {
    const artist = await this.artistModel
      .findByIdAndDelete(this.toObjectId(id, 'Artist'))
      .lean();
    if (!artist) {
      throw new NotFoundException(`Artist ${id} not found`);
    }

    await this.userModel.updateOne(
      { _id: artist.user_id, role: UserRole.ARTIST },
      { role: UserRole.USER },
    );

    return this.toPublic(artist);
  }

  private toObjectId(id: string, label: 'Artist' | 'User') {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`${label} ${id} not found`);
    }
    return new Types.ObjectId(id);
  }

  private toPublic(artist: StoredArtist) {
    return {
      artist_id: artist._id.toString(),
      user_id: artist.user_id.toString(),
      artist_name: artist.artist_name,
      bio: artist.bio ?? '',
      genre: artist.genre ?? '',
      social_links: artist.social_links ?? {},
      verification_status: artist.verification_status,
    };
  }

  private rethrowDuplicate(error: unknown): never {
    if (this.isDuplicateKey(error)) {
      const field = Object.keys(error.keyPattern ?? {})[0];
      if (field === 'email') {
        throw new ConflictException('Email already exists');
      }
      if (field === 'username') {
        throw new ConflictException('Username already exists');
      }
      throw new ConflictException('This user already has an artist profile');
    }
    throw error;
  }

  private isDuplicateKey(
    error: unknown,
  ): error is { code: number; keyPattern?: Record<string, number> } {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code: unknown }).code === 11000
    );
  }
}
