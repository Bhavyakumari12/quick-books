import axios from 'axios';
import { stringify } from 'querystring';
import QUICKBOOKS_CONFIG from '../config/quickbooks.js';
import tokenService from '../services/tokenService.js';
import { HTTP_STATUS, QUICKBOOKS_HEADERS, ERROR_MESSAGES, LOG_MESSAGES } from '../constants/index.js';
import logger from '../utils/logger.js';

export const connect = async (req, res) => {
  try {
    const authUrl = `${QUICKBOOKS_CONFIG.authUrl}?${stringify({
      client_id: QUICKBOOKS_CONFIG.clientId,
      response_type: 'code',
      scope: 'com.intuit.quickbooks.accounting',
      redirect_uri: QUICKBOOKS_CONFIG.redirectUri,
      state: 'random_state',
    })}`;

    logger.info(LOG_MESSAGES.REDIRECTING_TO_QB_AUTH);
    res.redirect(authUrl);
  } catch (error) {
    logger.error(LOG_MESSAGES.ERROR_IN_CONNECT, { error: error.message });
    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ success: false, message: ERROR_MESSAGES.FAILED_INITIATE_OAUTH });
  }
};

export const callback = async (req, res) => {
  try {
    const { code, state, error, error_description, realmId } = req.query;

    if (error) {
      logger.error(LOG_MESSAGES.OAUTH_ERROR_FROM_QB, { error, error_description });
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ success: false, message: error_description || error });
    }

    if (!code) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ success: false, message: ERROR_MESSAGES.AUTHORIZATION_CODE_REQUIRED });
    }

    if (!realmId) {
      logger.error('Missing realmId in OAuth callback', { realmId });
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ success: false, message: 'Missing realmId from QuickBooks' });
    }

    const tokenResponse = await axios.post(QUICKBOOKS_CONFIG.tokenUrl, stringify({
      grant_type: 'authorization_code',
      code,
      redirect_uri: QUICKBOOKS_CONFIG.redirectUri,
    }), {
      auth: {
        username: QUICKBOOKS_CONFIG.clientId,
        password: QUICKBOOKS_CONFIG.clientSecret,
      },
      headers: {
        [QUICKBOOKS_HEADERS.CONTENT_TYPE]: QUICKBOOKS_HEADERS.CONTENT_TYPE_URLENCODED,
      },
    });

    const { access_token, refresh_token, expires_in } = tokenResponse.data;

    console.log('✓ OAuth Success - realmId:', realmId);

    await tokenService.storeTokens(access_token, refresh_token, realmId, expires_in);

    logger.info(LOG_MESSAGES.OAUTH_CALLBACK_SUCCESSFUL, { companyId: realmId });

    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/auth/success?companyId=${realmId}`);
  } catch (error) {
    console.error('Error in OAuth callback:', error.response);
    logger.error(LOG_MESSAGES.ERROR_IN_OAUTH_CALLBACK, {
      error: error.response?.data || error.message,
    });
    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ success: false, message: ERROR_MESSAGES.FAILED_COMPLETE_OAUTH });
  }
};