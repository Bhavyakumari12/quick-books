import axios from 'axios';
import QuickbooksTokens from '../models/QuickbooksTokens.js';
import QUICKBOOKS_CONFIG from '../config/quickbooks.js';
import { QUICKBOOKS_HEADERS, LOG_MESSAGES } from '../constants/index.js';
import logger from '../utils/logger.js';

const tokenService = {
  async storeTokens(accessToken, refreshToken, companyId, expiresIn) {
    try {
      const expiresAt = new Date(Date.now() + expiresIn * 1000);

      const tokenDoc = await QuickbooksTokens.findOneAndUpdate(
        { companyId },
        {
          accessToken,
          refreshToken,
          expiresIn: expiresAt,
        },
        { upsert: true, new: true }
      );

      logger.info(LOG_MESSAGES.TOKENS_STORED_SUCCESSFULLY, { companyId });
      return tokenDoc;
    } catch (error) {
      logger.error(LOG_MESSAGES.ERROR_STORING_TOKENS, { error: error.message, companyId });
      throw error;
    }
  },

  async getTokens(companyId) {
    try {
      const tokenDoc = await QuickbooksTokens.findOne({ companyId });
      return tokenDoc;
    } catch (error) {
      logger.error(LOG_MESSAGES.ERROR_RETRIEVING_TOKENS, { error: error.message, companyId });
      throw error;
    }
  },

  isTokenExpired(expiresIn) {
    return new Date() >= new Date(expiresIn);
  },

  async refreshToken(companyId) {
    try {
      const tokenDoc = await this.getTokens(companyId);
      if (!tokenDoc) {
        throw new Error('No tokens found for company');
      }

      const response = await axios.post(QUICKBOOKS_CONFIG.tokenUrl, null, {
        params: {
          grant_type: 'refresh_token',
          refresh_token: tokenDoc.refreshToken,
        },
        auth: {
          username: QUICKBOOKS_CONFIG.clientId,
          password: QUICKBOOKS_CONFIG.clientSecret,
        },
        headers: {
          [QUICKBOOKS_HEADERS.CONTENT_TYPE]: QUICKBOOKS_HEADERS.CONTENT_TYPE_URLENCODED,
        },
      });

      const { access_token, refresh_token, expires_in } = response.data;

      await this.storeTokens(access_token, refresh_token, companyId, expires_in);

      logger.info(LOG_MESSAGES.TOKEN_REFRESHED_SUCCESSFULLY, { companyId });
      return access_token;
    } catch (error) {
      logger.error(LOG_MESSAGES.ERROR_REFRESHING_TOKEN, {
        error: error.response?.data || error.message,
        companyId,
      });
      throw error;
    }
  },

  async getValidAccessToken(companyId) {
    const tokenDoc = await this.getTokens(companyId);
    if (!tokenDoc) {
      throw new Error('No tokens found for company');
    }

    if (this.isTokenExpired(tokenDoc.expiresIn)) {
      return await this.refreshToken(companyId);
    }

    return tokenDoc.accessToken;
  },
};

export default tokenService;