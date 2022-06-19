import React from "react";
import { NormalText } from "../../components/styled/text.styled";
import { Stack } from "../../components/styled/layout.styled";
import useRedux from "src/redux/useRedux";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { isAuthenticated } from "src/helper/generalFunction";

const DashboardPage = () => {
  const navigate = useNavigate();
  const {
    storeState: {
      Auth: { data },
    },
  } = useRedux();

  React.useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    }
  }, []);

  return (
    <MerchantLayout>
      <Stack direction="row">
        <NormalText>
          {isAuthenticated() && (
            <>
              <NormalText fontSize="20px" fontWeight="bold">{`Hello ${
                data && data.profile_data && data.profile_data.name
                  ? data.profile_data.name
                  : ""
              }`}</NormalText>
            </>
          )}
        </NormalText>
      </Stack>
    </MerchantLayout>
  );
};

export default DashboardPage;
