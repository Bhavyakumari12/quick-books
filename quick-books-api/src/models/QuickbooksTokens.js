import mongoose from 'mongoose';

const quickbooksTokensSchema = new mongoose.Schema({
  accessToken: {
    type: String,
    required: true,
  },
  refreshToken: {
    type: String,
    required: true,
  },
  companyId: {
    type: String,
    required: true,
    unique: true,
  },
  expiresIn: {
    type: Date,
    required: true,
  },
}, {
  timestamps: true,
});

export default mongoose.model('QuickbooksTokens', quickbooksTokensSchema);