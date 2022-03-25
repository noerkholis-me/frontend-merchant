import React from "react";
// import ReactDatatable from '@ashvin27/react-datatable';
import DataTable from "react-data-table-component";
import { Box, InputBase, Grid } from "@mui/material";
import styles from "./styles";
import { NormalText } from "src/components/styled/text.styled";
import { styled, alpha } from "@mui/material/styles";
import { Button } from "src/components/styled/button.styled";

interface Props {
  columns?: any;
  records?: any;
  title?: string;
  isSearch?: boolean;
  addButton?: boolean;
  titleAdd?: string;
  handleAddButton?(): any ;
  onChangeSearch?(e : any): any ;
  valueSearch?: any;
  progressPending?: boolean;
  paginationPerPage?: number;
  onChangeRowsPerPage?(currentRowsPerPage: number, currentPage: number): any ;
  onChangePage?(page: number, totalRows: number): any ;
  filter?: React.ReactNode | undefined;
}

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  border: "1px solid grey",
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "auto",
  },
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 1),
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));

const Tables = ({
    records,
    columns,
    title,
    isSearch,
    addButton,
    titleAdd,
    handleAddButton,
    onChangeSearch,
    valueSearch,
    progressPending,
    paginationPerPage,
    onChangeRowsPerPage,
    onChangePage,
    filter,
  }: Props) => {
    return (
      <Box sx={[styles.boxStyled, styles.width100p, styles.padding20]}>
        <Grid container spacing={2} style={{ marginBottom : 20 }}>
          <Grid item xs={10}>
            <NormalText
              textAlign="start"
              fontWeight={"bold"}
              fontSize={"18px"}
              margin={"0 0 20px 0"}
            >
              {title}
            </NormalText>
          </Grid>
          <Grid
            item
            xs={2}
            container
            direction="row"
            justifyContent="flex-end"
            alignItems="flex-start"
            style={{ paddingRight : 20 }}
          >
            {addButton ? (
              <Button onClick={handleAddButton} variant="primary" width={"75%"}>
                {titleAdd}
              </Button>
            ) : null}
          </Grid>
        </Grid>
        <Grid
          container
          direction="row"
          justifyContent={filter ? "flex-start" : "flex-end"}
          alignItems="flex-start"
        >
          {filter ? (
            <Grid item xs={9}>
              {filter}
            </Grid>
          ) : null}
          {isSearch ? (
            <Grid item xs={3}>
              <Search>
                <StyledInputBase
                  placeholder="Search…"
                  inputProps={{ "aria-label": "search" }}
                  value={valueSearch}
                  onChange={onChangeSearch}
                />
              </Search>
            </Grid>
          ) : null}
        </Grid>
        <Box sx={[styles.boxStyled, styles.width98p, styles.margin10]}>
          <DataTable
            columns={columns}
            data={records}
            responsive
            pagination
            striped
            progressPending={progressPending}
            paginationPerPage={paginationPerPage}
            onChangeRowsPerPage={onChangeRowsPerPage}
            onChangePage={onChangePage}
          />
        </Box>
      </Box>
    );
  };
  
  export default Tables;
  