import { GoogleAdsApi } from 'google-ads-api';

export const googleAdsClient = new GoogleAdsApi({
  client_id: process.env.GADS_CLIENT_ID || 'mock_client_id',
  client_secret: process.env.GADS_CLIENT_SECRET || 'mock_client_secret',
  developer_token: process.env.GADS_DEV_TOKEN || 'mock_dev_token',
});

// Example connection hook
export const getCustomer = (customerId: string) => {
  return googleAdsClient.Customer({
    customer_id: customerId.replace(/-/g, ''), // Strip MCC dash formats
    refresh_token: process.env.GADS_REFRESH_TOKEN || 'mock_refresh',
  });
};
