import { createAsyncThunk } from '@reduxjs/toolkit';
import ApiService from 'src/services/ApiService';
import { getToken } from 'src/helper/generalFunction';
import {
  DeliverySettingState,
  DeliverySettingPayload,
  UpdateDeliverySettingPayload,
  DeliverySettingListPayload,
} from './types';

export const deliverySettingList = createAsyncThunk(
  'deliverysetting/list',
  async (body: DeliverySettingListPayload) => {
    const config = {
      headers: {
        token: getToken(),
      },
    };

    try {
      const response = await ApiService.get(
        `${process.env.REACT_APP_API_URL}/merchant/delivery-setting?limit=${body.limit}&offset=${body.offset}`,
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
        } as unknown as DeliverySettingState;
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
  async (body: DeliverySettingPayload) => {
    const config = {
      headers: {
        token: getToken(),
      },
    };

    try {
      const response = await ApiService.post(
        `${process.env.REACT_APP_API_URL}/merchant/delivery-setting`,
        body,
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

export const deliverySettingDetail = createAsyncThunk(
  'deliverysetting/detail',
  async (id: number) => {
    const config = {
      headers: {
        token: getToken(),
      },
    };

    try {
      const response = await ApiService.get(
        `${process.env.REACT_APP_API_URL}/merchant/delivery-setting/${id}`,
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
        } as unknown as DeliverySettingState;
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

export const updateDeliverySetting = createAsyncThunk(
  'deliverysetting/update',
  async (body: UpdateDeliverySettingPayload) => {
    const config = {
      headers: {
        token: getToken(),
      },
    };

    try {
      const response = await ApiService.put(
        `${process.env.REACT_APP_API_URL}/merchant/delivery-setting/${body.id}`,
        body.body,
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
        } as unknown as DeliverySettingState;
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

export const deleteDeliverySetting = createAsyncThunk(
  'deliverysetting/delete',
  async (id: number) => {
    const config = {
      headers: {
        token: getToken(),
      },
    };

    try {
      const response = await ApiService.delete(
        `${process.env.REACT_APP_API_URL}/merchant/delivery-setting/${id}`,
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
