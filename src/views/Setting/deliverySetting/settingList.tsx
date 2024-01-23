import { NormalText } from 'src/components/styled/text.styled';
import { Box, Stack, Grid, IconButton, Link } from '@mui/material';
import { Button } from 'src/components/styled/button.styled';
import useRedux from 'src/redux/useRedux';
import Tables from 'src/components/Table/tableData';
import { useEffect, useRef, useState } from 'react';
import { DeliverySettingResponse } from 'src/redux/deliverySetting/types';
import checkPermission from 'src/helper/checkPermission';
import { Delete, Edit, Search, Close } from '@mui/icons-material';
import Table from './table';

interface SettingList {
  handleTab: Function;
  handleFormId: Function;
}

const SettingList = ({ handleTab, handleFormId }: SettingList) => {
  const { thunkDispatch } = useRedux();
  const firstRun = useRef(true);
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
      name: 'Biaya Layanan (%)',
      selector: (row: any) => row.service,
      sortable: true,
    },
    // {
    //   name: "Tipe Biaya Platform",
    //   selector: (row: any) => row.platform_fee_type,
    //   sortable: true,
    // },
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
            {checkPermission('Product', 'is_edit') && (
              <IconButton
                aria-label="edit"
                color="primary"
                onClick={() => {
                  handleTab('form');
                  handleFormId(item.id);
                }}
              >
                <Edit />
              </IconButton>
            )}

            <IconButton aria-label="detail" color="warning">
              <Search />
            </IconButton>

            {checkPermission('Product', 'is_delete') && (
              <IconButton
                aria-label="delete"
                color="error"
                onClick={() => {
                  // setDeletedId(item.product_id);
                  // setOpen(!open);
                }}
              >
                <Delete />
              </IconButton>
            )}
          </Grid>
        );
      },
    },
  ];

  const loadSettingList = () => {};

  useEffect(() => {}, []);

  return (
    <Box paddingX={1} paddingY={1}>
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
      {/* <Tables
        hasContainer={false}
        records={histories && histories.data ? histories.data : []}
        columns={columns}
        totalRow={
          histories && histories.meta && histories.meta.total
            ? histories.meta.total
            : 0
        }
        paginationPerPage={tableSetting.limit}
        progressPending={loading}
        onChangePage={(page) =>
          setTableSetting({ ...tableSetting, offset: page - 1 })
        }
        onChangeRowsPerPage={(currentRowsPerPage) =>
          setTableSetting({ ...tableSetting, limit: currentRowsPerPage })
        }
      /> */}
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
