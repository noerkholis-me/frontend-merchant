import { useEffect, useRef, useState } from 'react';
import { Box, Stack, Switch } from '@mui/material';
import TextField from 'src/components/Inputs/TextField';
import CurrencyFormat from 'react-currency-format';
import Dropdown, { OptionProps } from 'src/components/Inputs/Dropdown';
import { NormalText } from 'src/components/styled/text.styled';
import useRedux from 'src/redux/useRedux';
import { Button } from 'src/components/styled/button.styled';
import { toast } from 'react-toastify';
import {
  addDeliverySetting,
  deliverySettingDetail,
  updateDeliverySetting,
} from 'src/redux/deliverySetting';
import { getAllStore, ListStoreData } from 'src/redux/storelist';

interface Form {
  handleTab: Function;
  formId: number;
}

const Form = ({ handleTab, formId }: Form) => {
  const { thunkDispatch } = useRedux();
  const [stores, setStores] = useState<ListStoreData[]>();
  const [edit, setEdit] = useState(false);
  const [submit, setSubmit] = useState(false);
  const [deliverySetting, setDeliverySetting] = useState({
    delivery_method: '',
    normal_price: 0,
    normal_price_max_range: 0,
    basic_price: 0,
    basic_price_max_range: 0,
    is_active_base_price: false,
    is_shipper: false,
    store_id: 0,
  });

  const listDeliveryMethod = [
    { label: 'Tarif per KM', value: 'KILOMETER' },
    { label: 'Tarif Flat', value: 'BASIC' },
  ];

  const isValidForm = () => {
    if (deliverySetting.is_shipper) {
      return true;
    }

    if (
      deliverySetting.is_active_base_price &&
      (!deliverySetting.store_id ||
        !deliverySetting.delivery_method ||
        !deliverySetting.basic_price ||
        !deliverySetting.basic_price_max_range ||
        deliverySetting.basic_price_max_range < 0)
    ) {
      return false;
    }

    if (
      !deliverySetting.is_active_base_price &&
      (!deliverySetting.store_id ||
        !deliverySetting.delivery_method ||
        !deliverySetting.normal_price ||
        !deliverySetting.normal_price_max_range ||
        deliverySetting.normal_price_max_range < 0)
    ) {
      return false;
    }

    return true;
  };

  const addSetting = async () => {
    try {
      const addSetting = await thunkDispatch(
        addDeliverySetting(deliverySetting)
      ).unwrap();

      if (addSetting && addSetting?.status === 'success') {
        handleTab('list');
        toast.success('Pengaturan pengiriman berhasil ditambahkan');
      } else {
        toast.error('Pengaturan pengiriman gagal ditambahkan');
      }
    } catch (error) {
      toast.error('Pengaturan pengiriman gagal ditambahkan');
    }
  };

  const updateSetting = async () => {
    try {
      const updateSetting = await thunkDispatch(
        updateDeliverySetting({ id: formId, body: deliverySetting })
      ).unwrap();

      if (updateSetting && updateSetting?.status === 'success') {
        handleTab('list');
        toast.success('Pengaturan pengiriman berhasil diperbarui');
      } else {
        toast.error('Pengaturan pengiriman gagal diperbarui');
      }
    } catch (error) {
      toast.error('Pengaturan pengiriman gagal diperbarui');
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setSubmit(true);

    if (!isValidForm()) {
      return;
    }

    if (edit) {
      updateSetting();
      return;
    }

    addSetting();
  };

  const loadCurrentSetting = async () => {
    try {
      const load = await thunkDispatch(deliverySettingDetail(formId)).unwrap();
      const stores = await thunkDispatch(
        getAllStore({ offset: 0, limit: 0 })
      ).unwrap();

      if (stores && stores.status === 'success') {
        setStores(stores.data.data);
      }

      if (load && load.status === 'success') {
        setDeliverySetting({
          delivery_method:
            load.data.data.delivery_method === 'Tarif Flat'
              ? 'BASIC'
              : 'KILOMETER',
          normal_price: Number(load.data.data.normal_price),
          normal_price_max_range: load.data.data.normal_price_max_range,
          basic_price: Number(load.data.data.basic_price),
          basic_price_max_range: load.data.data.basic_price_max_range,
          is_active_base_price: load.data.data.is_active_base_price,
          is_shipper: load.data.data.is_shipper,
          store_id: load.data.data.store_id,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const loadStores = async () => {
    try {
      const stores = await thunkDispatch(
        getAllStore({ offset: 0, limit: 0 })
      ).unwrap();

      if (stores && stores.status === 'success') {
        setStores(stores.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (formId && formId > 0) {
      setEdit(true);
      loadCurrentSetting();
    } else {
      loadStores();
    }
  }, []);

  return (
    <Box paddingX={1} paddingY={1}>
      <NormalText
        textAlign="start"
        fontWeight={'bold'}
        fontSize={'18px'}
        margin={'10px 0 20px 0'}
      >
        Pengaturan Pengiriman
      </NormalText>

      <form onSubmit={handleSubmit}>
        <Box sx={{ marginTop: '10px' }}>
          <Dropdown
            disabled={edit ? true : false}
            value={deliverySetting.store_id}
            onChange={(e: any) => {
              setDeliverySetting({ ...deliverySetting, store_id: e });
            }}
            label="Pilih Toko"
            isRequired
            validationText="Toko wajib diisi"
            validationType={submit && !deliverySetting.store_id ? 'ERROR' : ''}
            options={
              stores
                ? stores.map((item) => {
                    return {
                      label: item.store_name,
                      value: item.id,
                    } as OptionProps;
                  })
                : []
            }
          />

          <>
            <NormalText fontSize="12px">Aktifkan Shipper</NormalText>
            <Switch
              value={deliverySetting.is_shipper}
              checked={deliverySetting.is_shipper}
              onChange={() =>
                setDeliverySetting({
                  ...deliverySetting,
                  is_shipper: !deliverySetting.is_shipper,
                })
              }
            />
          </>

          {deliverySetting.is_shipper ? null : (
            <>
              <Dropdown
                value={deliverySetting.delivery_method}
                onChange={(e: any) =>
                  setDeliverySetting({
                    ...deliverySetting,
                    delivery_method: e,
                  })
                }
                label="Metode Perhitungan"
                options={listDeliveryMethod}
              />

              <>
                <NormalText fontSize={'12px'}>
                  {deliverySetting.delivery_method === 'KILOMETER'
                    ? 'Tarif per KM'
                    : deliverySetting.delivery_method === 'BASIC'
                    ? 'Tarif Flat'
                    : 'Tarif'}
                  *
                </NormalText>
                <CurrencyFormat
                  customInput={TextField}
                  min={0}
                  thousandSeparator={true}
                  value={deliverySetting.normal_price}
                  onValueChange={(e: any) => {
                    setDeliverySetting({
                      ...deliverySetting,
                      normal_price: Number(e.value),
                    });
                  }}
                />
              </>

              <TextField
                type={'number'}
                label={'Jangkauan Maksimal (KM)'}
                isRequired
                value={deliverySetting.normal_price_max_range}
                onChange={(e: any) =>
                  setDeliverySetting({
                    ...deliverySetting,
                    normal_price_max_range: Number(e.target.value),
                  })
                }
                validationType={
                  deliverySetting.normal_price_max_range < 0 ||
                  (!deliverySetting.normal_price_max_range && submit)
                    ? 'ERROR'
                    : ''
                }
                validationText={
                  'Jangkauan maksimal tidak boleh kosong atau kurang dari nol!'
                }
                placeholder="Masukkan jangkauan maksimal"
              />

              <>
                <NormalText fontSize="12px">Aktifkan Tarif Dasar</NormalText>
                <Switch
                  value={deliverySetting.is_active_base_price}
                  checked={deliverySetting.is_active_base_price}
                  onChange={() =>
                    setDeliverySetting({
                      ...deliverySetting,
                      is_active_base_price:
                        !deliverySetting.is_active_base_price,
                    })
                  }
                />
              </>

              {deliverySetting.is_active_base_price ? (
                <>
                  <>
                    <NormalText fontSize={'12px'}>
                      Tarif Dasar Flat (Rp) *
                    </NormalText>
                    <CurrencyFormat
                      customInput={TextField}
                      min={0}
                      thousandSeparator={true}
                      value={deliverySetting.basic_price}
                      onValueChange={(e: any) => {
                        setDeliverySetting({
                          ...deliverySetting,
                          basic_price: Number(e.value),
                        });
                      }}
                    />
                  </>

                  <TextField
                    type={'number'}
                    label={'Jangkauan Maksimal Tarif Dasar (KM)'}
                    isRequired
                    value={deliverySetting.basic_price_max_range}
                    onChange={(e: any) =>
                      setDeliverySetting({
                        ...deliverySetting,
                        basic_price_max_range: Number(e.target.value),
                      })
                    }
                    validationType={
                      deliverySetting.basic_price_max_range < 0 ||
                      (submit && !deliverySetting.basic_price_max_range)
                        ? 'ERROR'
                        : ''
                    }
                    validationText={
                      'Jangkauan maksimal tidak boleh kosong atau kurang dari nol!'
                    }
                    placeholder="Masukkan jangkauan maksimal"
                  />
                </>
              ) : null}
            </>
          )}

          <hr />
          <Stack
            direction="row"
            sx={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <Stack direction={'row'}>
              <Button
                margin="0 10px 0 0"
                type="submit"
                variant="danger"
                onClick={() => {
                  handleTab('list');
                }}
              >
                Kembali
              </Button>
              <Button type="submit" variant="primary" onClick={() => {}}>
                Simpan
              </Button>
            </Stack>
          </Stack>
        </Box>
      </form>
    </Box>
  );
};

export default Form;
