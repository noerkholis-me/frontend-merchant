import { NormalText } from 'src/components/styled/text.styled';
import { Box, Stack, Grid, IconButton, Tooltip } from '@mui/material';
import { Button } from 'src/components/styled/button.styled';
import useRedux from 'src/redux/useRedux';
import { useEffect, useState } from 'react';
import {
  DeliverySettingResponse,
  deliverySettingList,
  deleteDeliverySetting,
} from 'src/redux/deliverySetting';
import { Delete, Edit } from '@mui/icons-material';
import ConfirmationModal from 'src/components/Modal/confirmation';
import Table from './table';
import { toast } from 'react-toastify';
import checkPermission from 'src/helper/checkPermission';

interface SettingList {
  handleTab: Function;
  handleFormId: Function;
}

const SettingList = ({ handleTab, handleFormId }: SettingList) => {
  const { thunkDispatch } = useRedux();
  const [id, setId] = useState(0);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tableSetting, setTableSetting] = useState({ offset: 0, limit: 10 });
  const [histories, setHistories] = useState<DeliverySettingResponse>();
  const columns = [
    {
      name: 'Toko',
      selector: (row: any) => row.store_name,
      sortable: true,
    },

    {
      name: 'Aksi',
      center: true,
      cell: (item: any) => {
        return (
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            {checkPermission('Delivery Setting', 'is_edit') && (
              <Tooltip title="Edit" placement="top">
                <IconButton
                  aria-label="edit"
                  color="primary"
                  onClick={() => {
                    handleFormId(item.id);
                    handleTab('form');
                  }}
                >
                  <Edit />
                </IconButton>
              </Tooltip>
            )}

            {checkPermission('Delivery Setting', 'is_delete') && (
              <Tooltip title="Delete" placement="top">
                <IconButton
                  aria-label="delete"
                  color="error"
                  onClick={() => {
                    setId(item.id);
                    setOpen(!open);
                  }}
                >
                  <Delete />
                </IconButton>
              </Tooltip>
            )}
          </Grid>
        );
      },
    },
  ];

  const handleDelete = async () => {
    try {
      const deleteSetting = await thunkDispatch(
        deleteDeliverySetting(id)
      ).unwrap();

      if (deleteSetting && deleteSetting.status === 'success') {
        setOpen(!open);
        toast.success('Pengaturan pengiriman berhasil dihapus');
        setId(0);
        loadSettingList();
      } else {
        toast.error('Pengaturan pengiriman gagal dihapus');
      }
    } catch (error) {
      console.log(error);
      toast.error('Pengaturan pengiriman gagal dihapus');
    }
  };

  const loadSettingList = async () => {
    setLoading(true);
    try {
      const settingList = await thunkDispatch(
        deliverySettingList(tableSetting)
      ).unwrap();

      if (settingList && settingList.status === 'success') {
        setHistories(settingList.data);
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettingList();
  }, [tableSetting]);

  return (
    <Box paddingX={1} paddingY={1}>
      <ConfirmationModal
        open={open}
        handleConfirm={() => handleDelete()}
        handleClose={() => setOpen(!open)}
        title="Konfirmasi"
        description="Apakah anda yakin ingin menghapus pengaturan pengiriman ini?"
      ></ConfirmationModal>
      <Stack
        direction={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
        marginBottom={8}
      >
        <NormalText textAlign="start" fontWeight={'bold'} fontSize={'18px'}>
          Daftar Pengaturan Pengiriman
        </NormalText>
        <Button
          variant="primary"
          onClick={() => {
            handleTab('form');
          }}
        >
          Tambah
        </Button>
      </Stack>

      <Table
        records={histories && histories.data ? histories.data : []}
        columns={columns}
        progressPending={loading}
        totalRow={
          histories && histories.meta && histories.meta.total
            ? histories.meta.total
            : 0
        }
        paginationPerPage={tableSetting.limit}
        onChangePage={(page) =>
          setTableSetting({ ...tableSetting, offset: page - 1 })
        }
        onChangeRowsPerPage={(currentRowsPerPage) =>
          setTableSetting({ ...tableSetting, limit: currentRowsPerPage })
        }
      />
    </Box>
  );
};

export default SettingList;
