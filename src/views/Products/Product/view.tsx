import React from "react";
import { styled } from "@mui/system";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import TabsUnstyled from "@mui/base/TabsUnstyled";
import TabsListUnstyled from "@mui/base/TabsListUnstyled";
import TabPanelUnstyled from "@mui/base/TabPanelUnstyled";
import { buttonUnstyledClasses } from "@mui/base/ButtonUnstyled";
import TabUnstyled, { tabUnstyledClasses } from "@mui/base/TabUnstyled";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import TextField from "src/components/Inputs/TextField";
import Dropdown from "src/components/Inputs/Dropdown";
import { Stack, Grid, Box, Switch } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Card from "src/components/Cards/card";
import ImageUpload from "./image.upload";
import Editor from "src/components/Editor";

const ProductView = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState(0);
  const [images, setImages] = React.useState([
    {
      file: "",
      main: true,
    },
    {
      file: "",
      main: false,
    },
    {
      file: "",
      main: false,
    },
    {
      file: "",
      main: false,
    },
    {
      file: "",
      main: false,
    },
  ]);

  const [payload, setPayload] = React.useState({
    name: "Ayam Goreng Mantan",
    category: 12310,
    subcategory: 1,
    brand: 2,
    product_type: 1,
    customizable: true,
    price: "20000",
    discount_type: "percent",
    discount: "50",
    final_price: "10000",
    short_description: "Ayam Goreng Ternikmat",
    description: "<b>Ayam Goreng Pedas Hot</b>",
  });

  const categories = [
    {
      value: 12310,
      label: "Makanan",
    },
    {
      value: 12313,
      label: "Minuman",
    },
  ];
  const subcategories = [
    {
      value: 1,
      label: "Makanan Berat",
    },
    {
      value: 2,
      label: "Makanan Ringan",
    },
  ];
  const brands = [
    {
      value: 1,
      label: "Brand 1",
    },
    {
      value: 2,
      label: "Brand 2",
    },
    {
      value: 3,
      label: "Brand 3",
    },
  ];
  const discounttype = [
    {
      value: "percent",
      label: "Persentase",
    },
    {
      value: "discount",
      label: "Potongan Harga",
    },
  ];

  const handleSubmit = () => {
    navigate("/products/product/list");
  };

  return (
    <MerchantLayout>
      <Card>
        <NormalText fontWeight={"bold"} fontSize={"20px"} margin={"0 0 20px 0"}>
          Detail Produk
        </NormalText>
        <TabsUnstyled defaultValue={0} value={activeTab}>
          <TabsList>
            <Tab onChange={() => setActiveTab(0)}>Nama {"&"} Kategori</Tab>
            <Tab onChange={() => setActiveTab(1)}>Detail</Tab>
            <Tab onChange={() => setActiveTab(2)}>Deskripsi</Tab>
          </TabsList>
          <TabPanel value={0}>
            <StyledBox>
              <TextField
                readonly
                label={"Nama Produk"}
                isRequired
                value={payload.name}
                onChange={(e) =>
                  setPayload({ ...payload, name: e.target.value })
                }
              ></TextField>
              <Dropdown
                disabled
                label={"Kategori"}
                isRequired
                options={categories}
                value={payload.category}
                onChange={(value: any) =>
                  setPayload({ ...payload, category: value })
                }
              />
              <Dropdown
                disabled
                label={"Sub Kategori"}
                isRequired
                options={subcategories}
                value={payload.subcategory}
                onChange={(value: any) =>
                  setPayload({ ...payload, subcategory: value })
                }
              />
              <Dropdown
                disabled
                label={"Brand"}
                isRequired
                options={brands}
                value={payload.brand}
                onChange={(value: any) =>
                  setPayload({ ...payload, brand: value })
                }
              />
              <Box width={"100%"} textAlign={"right"}>
                <Button variant="primary" onClick={() => setActiveTab(1)}>
                  Selanjutnya
                </Button>
              </Box>
            </StyledBox>
          </TabPanel>
          <TabPanel value={1} key={1}>
            <StyledBox>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={12} md={6}>
                  <Dropdown
                    disabled
                    label={"Tipe Produk"}
                    isRequired
                    value={payload.product_type}
                    options={subcategories}
                    onChange={(value: any) =>
                      setPayload({ ...payload, product_type: value })
                    }
                  />
                  <NormalText fontSize="12px">Customizable *</NormalText>
                  <Switch defaultChecked />
                </Grid>
                <Grid item xs={12} sm={12} md={6}>
                  <TextField
                    readonly
                    label={"Harga Produk (Rp)"}
                    isRequired
                    value={payload.price}
                    onChange={(e) =>
                      setPayload({ ...payload, price: e.target.value })
                    }
                  ></TextField>
                  <Grid container spacing={1}>
                    <Grid item xs={12} sm={6} md={6}>
                      <Dropdown
                        disabled
                        label="Tipe Diskon"
                        isRequired
                        options={discounttype}
                        value={payload.discount_type}
                        onChange={(value: any) =>
                          setPayload({ ...payload, discount_type: value })
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                      <TextField
                        readonly
                        label={"Diskon"}
                        isRequired
                        placeholder={
                          payload.discount_type
                            ? payload.discount_type === "percent"
                              ? "%"
                              : "Rp"
                            : "Silahkan pilih tipe diskon"
                        }
                        value={payload.discount}
                        onChange={(e) =>
                          setPayload({ ...payload, discount: e.target.value })
                        }
                      ></TextField>
                    </Grid>
                  </Grid>
                  <TextField
                    readonly
                    label={"Harga produk setelah diskon (Rp)"}
                    isRequired
                    value={payload.final_price}
                    onChange={(e) =>
                      setPayload({ ...payload, final_price: e.target.value })
                    }
                  ></TextField>
                </Grid>
                <Grid item xs={12} sm={12} md={12}>
                  <NormalText fontSize={"15px"} fontWeight={"bold"}>
                    Foto Produk *
                  </NormalText>
                  <NormalText fontSize={"12px"}>
                    Masukan foto produk dengan ukuran maksimal 512 KB{" "}
                  </NormalText>
                  <Grid container>
                    {images &&
                      images.map((item, index) => (
                        <Grid key={`images-${index}`} xs={4} sm={6} md={1.5}>
                          <ImageUpload
                            main={item.main}
                            file={item.file}
                            onChange={(e: any) => {
                              var temp = [...images];
                              temp[index].file = e.target.files[0];
                              setImages(temp);
                            }}
                          />
                        </Grid>
                      ))}
                  </Grid>
                </Grid>
              </Grid>
              <Box width={"100%"} margin={"20px 0 0 0"}>
                <Stack direction={"row"} justifyContent={"space-between"}>
                  <Button variant="danger" onClick={() => setActiveTab(0)}>
                    Kembali
                  </Button>
                  <Button variant="primary" onClick={() => setActiveTab(2)}>
                    Selanjutnya
                  </Button>
                </Stack>
              </Box>
            </StyledBox>
          </TabPanel>
          <TabPanel value={2}>
            <StyledBox>
              <TextField
                readonly
                label={"Deskripsi singkat"}
                isRequired
                value={payload.short_description}
                onChange={(e) =>
                  setPayload({ ...payload, short_description: e.target.value })
                }
              ></TextField>
              <NormalText fontSize={"12px"} margin={"10px 0 5px 0"}>
                Deskripsi *
              </NormalText>
              <Editor
                value={payload.description}
                onChange={(value: any) =>
                  setPayload({ ...payload, description: value })
                }
              ></Editor>
              <Box width={"100%"} margin={"20px 0 0 0"}>
                <Stack direction={"row"} justifyContent={"space-between"}>
                  <Button variant="danger" onClick={() => setActiveTab(1)}>
                    Kembali
                  </Button>
                  <Button variant="primary" onClick={() => handleSubmit()}>
                    Kembali Ke Daftar Produk
                  </Button>
                </Stack>
              </Box>
            </StyledBox>
          </TabPanel>
        </TabsUnstyled>
      </Card>
    </MerchantLayout>
  );
};

const Tab = styled(TabUnstyled)`
  font-family: sans-serif;
  color: white;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: bold;
  min-width: 100px;
  background-color: white;
  /* background-color: grey; */
  padding: 6px 20px;
  border: none;
  border: 1px solid #f1f1f1;
  display: flex;
  justify-content: start;
  color: black;
  border-bottom: none;
  border-radius: 0 100px 0 0;
  transition: ease-in-out 0.4s;

  &:hover {
    background-color: #f1f1f1;
  }

  &:focus {
    color: #fff;
    outline: 2px solid grey;
    outline-offset: 2px;
  }

  &.${tabUnstyledClasses.selected} {
    background-color: #ffc535;
    color: white;
  }

  &.${buttonUnstyledClasses.disabled} {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const TabPanel = styled(TabPanelUnstyled)`
  width: 100%;
  font-family: IBM Plex Sans, sans-serif;
  font-size: 0.875rem;
`;

const TabsList = styled(TabsListUnstyled)`
  min-width: 320px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  align-content: space-between;
`;

const StyledBox = styled(Box)`
  width: 100%;
  min-height: 200px;
  background: white;
  padding: 10px;
`;

export default ProductView;
