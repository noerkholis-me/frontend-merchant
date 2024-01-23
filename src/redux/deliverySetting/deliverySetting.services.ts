import { createAsyncThunk } from '@reduxjs/toolkit';
import ApiService from 'src/services/ApiService';
import { getToken } from 'src/helper/generalFunction';
import { DeliverySettingState } from './types';

export const deliverySettingList = createAsyncThunk(
  'deliverysetting/list',
  async () => {
    const config = {
      headers: {
        token: getToken(),
      },
    };

    try {
      const response = await ApiService.put(
        `${process.env.REACT_APP_API_URL}/merchant/customer/change-status`,
        config
      );

      if (response && response.data) {
        return {
          data: response.data,
          status: 'success',
          error: null,
        } as unknown as DeliverySettingState;
      } else {
        return {
          data: response.data.message,
          status: 'empty',
          error: null,
        };
      }
    } catch (error) {
      if (error)
        return {
          data: 'Something went wrong!',
          status: 'error',
          error: error,
        } as unknown as DeliverySettingState;
    }
  }
);

export const addDeliverySetting = createAsyncThunk(
  'deliverysetting/add',
  async () => {
    const config = {
      headers: {
        token: getToken(),
      },
    };

    try {
      const response = await ApiService.put(
        `${process.env.REACT_APP_API_URL}/merchant/customer/change-status`,
        config
      );

      if (response && response.data) {
        return {
          data: response.data,
          status: 'success',
          error: null,
        } as unknown as DeliverySettingState;
      } else {
        return {
          data: response.data.message,
          status: 'empty',
          error: null,
        };
      }
    } catch (error) {}
  }
);

export const updateDeliverySetting = createAsyncThunk(
  'deliverysetting/add',
  async () => {
    const config = {
      headers: {
        token: getToken(),
      },
    };

    try {
      const response = await ApiService.put(
        `${process.env.REACT_APP_API_URL}/merchant/customer/change-status`,
        config
      );

      if (response && response.data) {
        return {
          data: response.data,
          status: 'success',
          error: null,
        } as unknown as DeliverySettingState;
      } else {
        return {
          data: response.data.message,
          status: 'empty',
          error: null,
        };
      }
    } catch (error) {}
  }
);

export const deleteDeliverySetting = createAsyncThunk(
  'deliverysetting/add',
  async () => {
    const config = {
      headers: {
        token: getToken(),
      },
    };

    try {
      const response = await ApiService.put(
        `${process.env.REACT_APP_API_URL}/merchant/customer/change-status`,
        config
      );

      if (response && response.data) {
        return {
          data: response.data,
          status: 'success',
          error: null,
        } as unknown as DeliverySettingState;
      } else {
        return {
          data: response.data.message,
          status: 'empty',
          error: null,
        };
      }
    } catch (error) {}
  }
);
