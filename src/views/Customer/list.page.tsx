import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import Tables from "src/components/Table/tableData";
import { Switch, FormControl, Select, MenuItem } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";

const statusFilter = [
  {
    id: 1,
    label: "Aktif",
  },
  {
    id: 0,
    label: "Non Aktif",
  },
];

const CustomerListPage = () => {
  const navigate = useNavigate();
  const [offset, setOffset] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  const columns = [
    {
      name: "Nama",
      selector: (row: any) => row.name,
      sortable: true,
      center: true,
    },
    {
      name: "Email",
      selector: (row: any) => row.email,
      sortable: true,
      center: true,
    },
    {
      name: "No Telepon",
      selector: (row: any) => row.phone,
      sortable: true,
      center: true,
    },
    {
      name: "Tanggal Daftar",
      selector: (row: any) => row.register,
      sortable: true,
      center: true,
    },
    {
      name: "Pembelian Terakhir",
      selector: (row: any) => row.last_order,
      sortable: true,
      center: true,
    },
    {
      name: "Status",
      selector: (row: any) => row.is_active,
      center: true,
      cell: (row: any) => {
        return (
          <Switch
            checked={row.is_active}
            onChange={(e: any) => console.log(e.target.checked)}
          />
        );
      },
    },
  ];

  const getAllCustomer = () => {
    setLoading(true);
    setLoading(false);
  };

  useEffect(() => {
    getAllCustomer();
  }, []);

  return (
    <MerchantLayout>
      <Tables
        records={dummy}
        columns={columns}
        title="Daftar Customer"
        isSearch={true}
        onChangeSearch={(e) => setFilter(e.target.value)}
        valueSearch={filter}
        handleAddButton={() => navigate("/customer/list")}
        progressPending={loading}
        paginationPerPage={limit}
        totalRow={dummy.length}
        onChangePage={(page) => setOffset(page)}
        onChangeRowsPerPage={(currentRowsPerPage) =>
          setLimit(currentRowsPerPage)
        }
        filter={
          <div
            style={{
              flexDirection: "row",
              width: "100%",
              display: "flex",
              marginBottom: 10,
            }}
          >
            <NormalText
              textAlign="start"
              fontSize={"16px"}
              margin={"0 20px 20px 0"}
            >
              Filter Status
            </NormalText>
            <FormControl sx={{ minWidth: 250 }}>
              <Select
                value={status}
                onChange={(e) => console.log(e.target.value)}
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
                sx={{ height: 40 }}
              >
                <MenuItem value="">
                  <em>Pilih Status</em>
                </MenuItem>
                {statusFilter.map((value, index) => {
                  return <MenuItem value={value.id}>{value.label}</MenuItem>;
                })}
              </Select>
            </FormControl>
          </div>
        }
      />
    </MerchantLayout>
  );
};

const dummy = [
  {
    name: "Galih",
    email: "galih@gmail.com",
    phone: "0765567788334",
    register: "2 June 2022",
    last_order: "15 June 2022",
    is_active: true,
  },
  {
    name: "Faki Naki",
    email: "fikinaki@gmail.com",
    phone: "0765567788334",
    register: "10 June 2022",
    last_order: "14 June 2022",
    is_active: true,
  },
  {
    name: "Faki Naki",
    email: "fikinaki@gmail.com",
    phone: "0765567788334",
    register: "10 June 2022",
    last_order: "14 June 2022",
    is_active: false,
  },
];

export default CustomerListPage;
