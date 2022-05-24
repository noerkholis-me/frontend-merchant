import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import UserGroups from "../layout";
import useRedux from "src/redux/useRedux";
import { getAppSetting, AppSettingData } from "src/redux/appsetting";
// import PopUp from "src/components/Modal/modal";
import { NormalText } from "src/components/styled/text.styled";
import Confirmation from "src/components/Modal/confirmation";
import Tables from "src/components/Table/tableData";
import { records } from "../dummy";
import { Button as ButtonMUI } from "@mui/material";

const Page = () => {
  const navigate = useNavigate();
  const [offset, setOffset] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [totalData, setTotalData] = useState(0);
  const [data, setData] = useState(records);

  const columns = [
    {
      name: "Ringkasan Pesanan",
      selector: (row: any) => {
        return (
          <div style={{ width: "715px" }}>
            <NormalText fontSize={"12px"} margin={"0px 0px 0px 0px"}>
              Order No. {row.order_no}
            </NormalText>
            <NormalText fontSize={"12px"} margin={"0px 0px 0px 0px"}>
              Payment Date {row.payment_date}
            </NormalText>
          </div>
        );
      },
      sortable: true,
      center: true,
    },
    {
      name: "Status Pesanan",
      selector: (row: any) => {
        return (
          <div>
            <NormalText margin={"0px 0px 15px 0px"} fontSize={"12px"}>
              {row.status}
            </NormalText>
            <ButtonMUI
              variant="contained"
              onClick={() => console.log("proses")}
              sx={{ width: 80, height: 30, fontSize: 12 }}
            >
              Proses
            </ButtonMUI>
          </div>
        );
      },
      sortable: true,
      center: true,
    },
    {
      name: "Produk & Qty",
      selector: (row: any) => {
        return (
          <div style={{ paddingTop: 10, paddingBottom: 10, height: "100%" }}>
            {row.product && row.product.length !== 0
              ? row.product.map((item: any, i: number) => {
                  return (
                    <div key={i}>
                      <NormalText fontSize={"12px"} margin={"0px 0px 0px 0px"}>
                        {item.name} ({item.qty}x)
                      </NormalText>
                      <NormalText fontSize={"12px"} margin={"5px 0px 0px 0px"}>
                        {item.addOn && item.addOn.length !== 0
                          ? "Additional:"
                          : ""}
                      </NormalText>
                      {item.addOn && item.addOn.length !== 0
                        ? item.addOn.map((x: any, y: number) => {
                            return (
                              <NormalText
                                fontSize={"12px"}
                                margin={"5px 0px 5px 15px"}
                              >
                                - {x.name}
                              </NormalText>
                            );
                          })
                        : null}
                    </div>
                  );
                })
              : null}
          </div>
        );
      },
      sortable: true,
      center: true,
    },
    {
      name: "Antrian",
      selector: (row: any) => {
        return (
          <NormalText margin={"0px 0px 0px 0px"} fontSize={"12px"}>
            {row.queue}
          </NormalText>
        );
      },
      sortable: true,
      center: true,
    },

    {
      name: "Customer",
      selector: (row: any) => {
        return (
          <NormalText margin={"0px 0px 0px 0px"} fontSize={"12px"}>
            {row.customer}
          </NormalText>
        );
      },
      sortable: true,
      center: true,
    },
    {
      name: "Tipe",
      selector: (row: any) => {
        return (
          <NormalText margin={"0px 0px 0px 0px"} fontSize={"12px"}>
            {row.type}
          </NormalText>
        );
      },
      sortable: true,
      center: true,
    },
  ];

  const [openModal, setOpenModal] = useState(false);
  const [statusModal, setStatusModal] = useState("");
  const [dataFirst, setDataFirst] = useState<AppSettingData>();
  const [errorValidasi, setErrorValidasi] = useState({
    name: "",
    primaryColor: "",
    secondaryColor: "",
    appLogo: "",
    favIcon: "",
    thershold: "",
  });

  const {
    thunkDispatch,
    storeState: { Auth, AppSetting },
  } = useRedux();

  const getAll = () => {
    thunkDispatch(getAppSetting())
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          console.log(res.data.data);
          res.data.data && setDataFirst(res.data.data);
          // setData(res.data.data);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  React.useEffect(() => {
    getAll();
    console.log("Auth", Auth);
  }, []);

  return (
    <MerchantLayout>
      <Confirmation
        handleConfirm={() => {
          if (statusModal === "success") {
            getAll();
          }
          setOpenModal(false);
        }}
        open={openModal}
        handleClose={() => {
          setOpenModal(false);
        }}
        hasCancel={false}
        title={statusModal === "success" ? "Sukses" : "Gagal"}
        description={
          statusModal === "success"
            ? "Berhasil menyimpan data app setting"
            : AppSetting?.error?.response?.data?.message
            ? AppSetting.error.response.data.message
            : "Gagal menyimpan data, silahkan periksa kembali data anda"
        }
      ></Confirmation>
      <UserGroups tabActive={5}>
        <Tables
          records={data}
          columns={columns}
          title=""
          isSearch={true}
          addButton={false}
          titleAdd=""
          // onChangeSearch={(e) => setFilter(e.target.value)}
          // valueSearch={filter}
          handleAddButton={() => console.log("tambah")}
          progressPending={loading}
          paginationPerPage={limit}
          totalRow={totalData}
          onChangePage={(page) => setOffset(page)}
          onChangeRowsPerPage={(currentRowsPerPage) =>
            setLimit(currentRowsPerPage)
          }
        />
      </UserGroups>
    </MerchantLayout>
  );
};

export default Page;
