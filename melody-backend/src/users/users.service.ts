import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { hash } from 'bcryptjs';
import { Model, Types } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User, UserRole } from './entities/user.entity.js';

type StoredUser = {
  _id: Types.ObjectId;
  username: string;
  email: string;
  profile_image?: string | null;
  role: UserRole;
  created_at?: Date;
};

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {}

  async create(createUserDto: CreateUserDto) {
    const password_hash = await hash(createUserDto.password, 10);

    try {
      const user = await this.userModel.create({
        username: createUserDto.username,
        email: createUserDto.email,
        password_hash,
        profile_image: createUserDto.profile_image ?? null,
        role: createUserDto.role ?? UserRole.USER,
      });
      return this.toPublic(user.toObject());
    } catch (error) {
      this.rethrowDuplicate(error);
    }
  }

  async findAll() {
    const users = await this.userModel.find().select('-password_hash').lean();
    return users.map((user) => this.toPublic(user));
  }

  async findOne(id: string) {
    const user = await this.userModel
      .findById(this.toObjectId(id))
      .select('-password_hash')
      .lean();
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return this.toPublic(user);
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const changes: Record<string, unknown> = {};

    if (updateUserDto.username !== undefined) {
      changes.username = updateUserDto.username;
    }
    if (updateUserDto.email !== undefined) {
      changes.email = updateUserDto.email;
    }
    if (updateUserDto.profile_image !== undefined) {
      changes.profile_image = updateUserDto.profile_image;
    }
    if (updateUserDto.role !== undefined) {
      changes.role = updateUserDto.role;
    }
    if (updateUserDto.password !== undefined) {
      changes.password_hash = await hash(updateUserDto.password, 10);
    }

    if (Object.keys(changes).length === 0) {
      return this.findOne(id);
    }

    try {
      const user = await this.userModel
        .findByIdAndUpdate(this.toObjectId(id), changes, {
          new: true,
          runValidators: true,
        })
        .select('-password_hash')
        .lean();

      if (!user) {
        throw new NotFoundException(`User ${id} not found`);
      }
      return this.toPublic(user);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.rethrowDuplicate(error);
    }
  }

  async remove(id: string) {
    const user = await this.userModel
      .findByIdAndDelete(this.toObjectId(id))
      .select('-password_hash')
      .lean();
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return this.toPublic(user);
  }

  private toObjectId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return new Types.ObjectId(id);
  }

  private toPublic(user: StoredUser) {
    return {
      user_id: user._id.toString(),
      username: user.username,
      email: user.email,
      profile_image: user.profile_image ?? null,
      role: user.role,
      created_at: user.created_at,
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
      throw new ConflictException('User already exists');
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
