import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export enum VerificationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export type ArtistDocument = HydratedDocument<Artist>;

@Schema({ collection: 'artists' })
export class Artist {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, unique: true })
  user_id: Types.ObjectId;

  @Prop({ required: true, trim: true })
  artist_name: string;

  @Prop({ type: String, default: '' })
  bio: string;

  @Prop({ type: String, default: '' })
  genre: string;

  @Prop({ type: Object, default: {} })
  social_links: Record<string, string>;

  @Prop({
    type: String,
    enum: VerificationStatus,
    default: VerificationStatus.PENDING,
  })
  verification_status: VerificationStatus;
}

export const ArtistSchema = SchemaFactory.createForClass(Artist);

ArtistSchema.pre('save', async function () {
  const userExists = await this.db.model('User').exists({ _id: this.user_id });
  if (!userExists) {
    throw new Error('An artist must have a corresponding user account');
  }
});
