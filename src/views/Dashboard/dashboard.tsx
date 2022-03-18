import React from "react";
import { AppContainer } from "../../components/styled/layout.styled";
import { NormalText } from "../../components/styled/text.styled";
import { Stack } from "../../components/styled/layout.styled";
import useRedux from "src/redux/useRedux";
import { Link } from "react-router-dom";
import { AuthLogout } from "src/redux/auth";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";

const DashboardPage = () => {
  const navigate = useNavigate();
  const {
    thunkDispatch,
    storeState: {
      Auth: { data },
    },
  } = useRedux();

  React.useEffect(() => {
    if (data && !data.isAuthenticated) {
      navigate("/login");
    }
  }, [data, thunkDispatch, navigate]);

  return (
    <MerchantLayout>
      <Stack direction="row">
        <NormalText>
          {data?.isAuthenticated && (
            <>
              <NormalText
                fontSize="20px"
                fontWeight="bold"
              >{`Helo, ${data.profile_data.full_name}`}</NormalText>
            </>
          )}
        </NormalText>
      </Stack>
    </MerchantLayout>
  );
};

export default DashboardPage;
