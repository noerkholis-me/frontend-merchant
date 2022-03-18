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

  const handleLogout = () => {
    thunkDispatch(AuthLogout({ email: "", password: "" }));
    localStorage.removeItem("@sandboxdata");
  };

  return (
    <MerchantLayout>
      <Stack direction="row">
        <NormalText>
          {data?.isAuthenticated && (
            <>
              {data && data.email && <NormalText fontSize="20px">{`Hello, ${data.email}`}</NormalText>}
            </>
          )}
        </NormalText>
      </Stack>
    </MerchantLayout>
  );
};

export default DashboardPage;
