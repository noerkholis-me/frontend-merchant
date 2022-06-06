import React from "react";
import { Box, Grid } from "@mui/material";
import MerchantLayout from "src/components/Layouts/MerchantLayout";

const styles = {
  container: {
    backgroundColor: "#ffff",
    display: "flex",
    flexDirection: "row",
    padding: 5,
  },
  details: {
    display: "flex",
    marginLeft: 5,
  },
  movieTitle: {
    fontSize: 15,
    marginBottom: 10,
    color: "black",
  },
  subtitle: {
    display: "flex",
    flexDirection: "column",
    width: 150,
    alignItems: "center",
    marginBottom: 12,
  },
  vote_text: {
    fontSize: 10,
  },
};

interface PdfProps {
  data?: OrderProps;
}

interface OrderProps {
  invoice_number: string;
  order_number: string;
  merchant_name: string;
  customer_name: string;
  total_amount: string;
  order_type: string;
  status_order: string;
  order_queue: number;
  order_detail: orderDetailProps[];
  status: string;
  payment_type: string;
  payment_channel: string;
  total_amount_payment: string;
  payment_date: string;
}

interface orderDetailProps {
  product_id: number;
  product_name: string;
  product_price: string;
  product_qty: number;
  notes: string;
  productAddOn: productAddOnProps[];
}

interface productAddOnProps {
  product_id: number;
  product_name: string;
  product_price: string;
  product_qty: number;
  notes: string;
}

export function PdfDocument({ data }: PdfProps) {
  return (
    <Box sx={styles.container}>
      <Grid>
        <Grid sx={styles.details}>
          <p style={styles.movieTitle}>Menu</p>
          {data && data.order_detail && data.order_detail.length !== 0
            ? data.order_detail.map((item, i) => {
                return (
                  <Grid sx={styles.subtitle} key={i}>
                    <p style={styles.vote_text}>
                      {item.product_name} ({item.product_qty})x
                    </p>
                    {item.productAddOn && item.productAddOn.length !== 0 && (
                      <p style={styles.vote_text}>Additional:</p>
                    )}
                    {item.productAddOn && item.productAddOn.length !== 0
                      ? item.productAddOn.map((x, y) => {
                          return (
                            <p style={styles.vote_text} key={y}>
                              {x.product_name} ({x.product_qty})x
                            </p>
                          );
                        })
                      : null}
                  </Grid>
                );
              })
            : null}
        </Grid>
        <Grid sx={styles.details}>
          <p style={styles.movieTitle}>Nama Pelanggan</p>
          <Grid sx={styles.subtitle}>
            <p style={styles.vote_text}>{data && data.customer_name}</p>
          </Grid>
        </Grid>
        <Grid sx={styles.details}>
          <p style={styles.movieTitle}>Antrian</p>
          <Grid sx={styles.subtitle}>
            <p style={styles.vote_text}>{data && data.order_queue}</p>
          </Grid>
        </Grid>
        <Grid sx={styles.details}>
          <p style={styles.movieTitle}>Tipe</p>
          <Grid sx={styles.subtitle}>
            <p style={styles.vote_text}>{data && data.order_type}</p>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
