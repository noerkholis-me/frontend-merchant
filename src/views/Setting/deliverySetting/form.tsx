import { useEffect, useRef, useState } from 'react';
import { Box, Stack, Switch } from '@mui/material';
import TextField from 'src/components/Inputs/TextField';
import CurrencyFormat from 'react-currency-format';
import Dropdown from 'src/components/Inputs/Dropdown';
import { NormalText } from 'src/components/styled/text.styled';
import useRedux from 'src/redux/useRedux';
import SelectStore from '../selectStore';
import { Button } from 'src/components/styled/button.styled';
import { toast } from 'react-toastify';

interface Form {
  handleTab: Function;
  formId: number;
}

const Form = ({ handleTab, formId }: Form) => {
  const {
    thunkDispatch,
    storeState: {
      Auth: {
        data: { user_type },
      },
    },
  } = useRedux();

  const firstRun = useRef(true);

  const [edit, setEdit] = useState(false);
  const [submit, setSubmit] = useState(false);
  const [deliverySetting, setDeliverySetting] = useState({
    store_id: 0,
    delivery_method: '',
    normal_price: 0,
    normal_price_max_range: 0,
    basic_price: 0,
    basic_price_max_range: 0,
    is_active_base_price: false,
    is_shipper: false,
  });

  const listDeliveryMethod = [
    { label: 'Tarif per KM', value: 'NORMAL' },
    { label: 'Tarif Flat', value: 'BASIC' },
  ];

  const isValidForm = () => {
    if (deliverySetting.is_shipper) {
      return false;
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

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmit(true);

    if (!isValidForm()) {
      return;
    }

    if (edit) {
      toast.success('Pengaturan pengiriman berhasil diperbarui');
      toast.error('Pengaturan pengiriman gagal diperbarui');
    }
    handleTab('list');
  };

  const loadCurrentSetting = async () => {};

  useEffect(() => {
    if (formId && formId > 0) {
      setEdit(true);
      loadCurrentSetting();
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
          {user_type && user_type === 'merchant' && (
            <SelectStore
              value={deliverySetting.store_id}
              onChange={(val: number) =>
                setDeliverySetting({ ...deliverySetting, store_id: val })
              }
            />
          )}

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
                  {deliverySetting.delivery_method === 'NORMAL'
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
                      normal_price: e.value,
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
                    normal_price_max_range: e.target.value,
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
                          basic_price: e.value,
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
                        basic_price_max_range: e.target.value,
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
