import { ReactNode } from "react";
import { styled } from "@mui/system";
import TabsUnstyled from "@mui/base/TabsUnstyled";
import TabsListUnstyled from "@mui/base/TabsListUnstyled";
import TabPanelUnstyled from "@mui/base/TabPanelUnstyled";
import { buttonUnstyledClasses } from "@mui/base/ButtonUnstyled";
import TabUnstyled, { tabUnstyledClasses } from "@mui/base/TabUnstyled";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface Props {
  onFirstClick?: () => void;
  onSecondClick?: () => void;
  onThirdClick?: () => void;
  tabActive: 0 | 1 | 2 | 3 | 4 | 5;
  children: ReactNode;
}

const UserGroups = ({ tabActive, children }: Props) => {
  const navigate = useNavigate();
  return (
    <TabsUnstyled defaultValue={tabActive}>
      <TabsList>
        <Tab onClick={() => navigate("/orders/new")}>Baru</Tab>
        <Tab onClick={() => navigate("/orders/process")}>Proses</Tab>
        <Tab onClick={() => navigate("/orders/ready")}>Siap di pickup</Tab>
        <Tab onClick={() => navigate("/orders/send")}>Dikirim</Tab>
        <Tab onClick={() => navigate("/orders/complete")}>Selesai</Tab>
        <Tab onClick={() => navigate("/orders/cancel")}>Batal</Tab>
      </TabsList>
      <TabPanel value={0}>
        <StyledBox>{tabActive === 0 && children}</StyledBox>
      </TabPanel>
      <TabPanel value={1}>
        <StyledBox>{tabActive === 1 && children}</StyledBox>
      </TabPanel>
      <TabPanel value={2}>
        <StyledBox>{tabActive === 2 && children}</StyledBox>
      </TabPanel>
      <TabPanel value={3}>
        <StyledBox>{tabActive === 3 && children}</StyledBox>
      </TabPanel>
      <TabPanel value={4}>
        <StyledBox>{tabActive === 4 && children}</StyledBox>
      </TabPanel>
      <TabPanel value={5}>
        <StyledBox>{tabActive === 5 && children}</StyledBox>
      </TabPanel>
    </TabsUnstyled>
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

export default UserGroups;
