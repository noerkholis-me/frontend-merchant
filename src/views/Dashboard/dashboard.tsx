import React from "react";
// import { NormalText } from "../../components/styled/text.styled";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { isAuthenticated } from "src/helper/generalFunction";
// import {
//   IconUsers,
//   IconPackage,
//   IconReportMoney,
//   IconSwitchHorizontal,
//   IconCoin
// } from "@tabler/icons";
import styled from "styled-components";
// import TransactionChart from "./transaction.charts";

const DashboardPage = () => {
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    }
  }, []);

  return (
    <MerchantLayout title={"Dashboard"}>
      <Box>
        {/* <Box>
          <NormalText
            fontWeight={"bold"}
            fontSize={"15px"}
            margin={"0 0 10px 0"}
          >
            Informasi Umum
          </NormalText>
          <Grid container spacing={1}>
            <Grid item md={4} xs={12} sm={6}>
              <CardBox
                icon={<IconUsers size={"50px"} />}
                count={223}
                title={"Pelanggan"}
              />
            </Grid>
            <Grid item md={4} xs={12} sm={6}>
              <CardBox
                icon={<IconPackage size={"50px"} />}
                count={165}
                title={"Produk"}
              />
            </Grid>
          </Grid>
        </Box>
        <Box margin={"20px 0 0 0"}>
          <NormalText
            fontWeight={"bold"}
            fontSize={"15px"}
            margin={"0 0 10px 0"}
          >
            Total Transaksi Tokomu
          </NormalText>
          <Grid container spacing={1}>
            <Grid item md={4} xs={12} sm={6}>
              <CardBox
                icon={<IconCoin size={"50px"} />}
                count={"1.423.000"}
                title={"Transaksi (Rp)"}
              />
            </Grid>
            <Grid item md={4} xs={12} sm={6}>
              <CardBox
                icon={<IconSwitchHorizontal size={"50px"} />}
                count={165}
                title={"Jumlah Transaksi"}
              />
            </Grid>
            <Grid item md={4} xs={12} sm={6}>
              <CardBox
                icon={<IconReportMoney size={"50px"} />}
                count={"500.000"}
                title={"Pencairan (Rp)"}
              />
            </Grid>
          </Grid>
        </Box>

        <NormalText
          fontWeight={"bold"}
          fontSize={"15px"}
          margin={"20px 0 10px 0"}
        >
          Transaksi
        </NormalText>
        <Box
          width={"100%"}
          sx={{
            background: "white",
            padding: "20px 0 10px 0",
            borderRadius: "10px",
          }}
        >
          <TransactionChart />
        </Box> */}
      </Box>
    </MerchantLayout>
  );
};

// const CardBox = ({
//   icon,
//   count,
//   title,
// }: {
//   icon: React.ReactNode;
//   count: number | string;
//   title: string;
// }) => {
//   return (
//     <CardBoxContainer>
//       <Stack
//         direction={"row"}
//         alignItems={"center"}
//         justifyContent={"space-between"}
//       >
//         <Stack direction={"column"}>
//           <NormalText fontWeight="bold" fontSize="30px">
//             {count}
//           </NormalText>
//           <NormalText fontWeight="bold" fontSize="15px">
//             {title}
//           </NormalText>
//         </Stack>
//         {icon}
//       </Stack>
//     </CardBoxContainer>
//   );
// };

// const CardBoxContainer = styled.div`
//   min-width: 100px;
//   border-radius: 10px;
//   background: #ffffff;
//   padding: 10px 20px;
//   box-shadow: 4px 4px #00000012;
// `;

export default DashboardPage;
