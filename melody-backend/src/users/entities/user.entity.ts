import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export enum UserRole {
  USER = 'user',
  ARTIST = 'artist',
  ADMIN = 'admin',
}

export type UserDocument = HydratedDocument<User>;

@Schema({
  collection: 'users',
  timestamps: { createdAt: 'created_at', updatedAt: false },
})
export class User {
  @Prop({ required: true, unique: true, trim: true })
  username: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, select: false })
  password_hash: string;

  @Prop({ type: String, default: null })
  profile_image: string | null;

  @Prop({ type: String, enum: UserRole, default: UserRole.USER })
  role: UserRole;

  created_at: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.virtual('artist', {
  ref: 'Artist',
  localField: '_id',
  foreignField: 'user_id',
  justOne: true,
});

UserSchema.post('findOneAndDelete', async function (doc: { _id: Types.ObjectId } | null) {
  if (!doc) {
    return;
  }
  await this.model.db.model('Artist').deleteOne({ user_id: doc._id });
});
