import axios from 'axios';
import { siteConfig } from '../config/siteConfig';

const apiClient = axios.create({
  baseURL: siteConfig.apiBaseUrl,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

const extractApiError = (error) => {
  if (error.response) {
    const { data, status } = error.response;
    if (status === 429) {
      return {
        message:
          data?.message ||
          'Too many submissions received. Please wait a few minutes or contact us directly by phone.',
        fieldErrors: {},
      };
    }

    const fieldErrors = {};
    if (Array.isArray(data?.errors)) {
      for (const item of data.errors) {
        if (item?.field && !fieldErrors[item.field]) {
          fieldErrors[item.field] = item.message;
        }
      }
    }

    return {
      message: data?.message || 'Unable to submit your request. Please verify your details.',
      fieldErrors,
    };
  }

  return {
    message:
      'Unable to reach the server right now. Please verify the backend service is running or reach us directly via Phone or WhatsApp.',
    fieldErrors: {},
  };
};

export const submitContactForm = async (payload) => {
  try {
    const response = await apiClient.post('/api/contact', payload);
    return response.data;
  } catch (error) {
    throw extractApiError(error);
  }
};

export const submitProductEnquiry = async (payload) => {
  try {
    const response = await apiClient.post('/api/enquiries', payload);
    return response.data;
  } catch (error) {
    throw extractApiError(error);
  }
};
