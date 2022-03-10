import React from "react";
import { AppContainer } from "../../components/styled/layout.styled";
import { NormalText } from "../../components/styled/text.styled";
import { Stack } from "../../components/styled/layout.styled";
import MainLayout from "src/components/Layouts/MainLayout";
import useRedux from "src/redux/useRedux";
import { Link } from "react-router-dom";
import { AuthLogout } from "src/redux/auth";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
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
    <MainLayout>
      <AppContainer position="fixed">
        <Stack direction="row" align="center">
          <NormalText>
            {data?.isAuthenticated && (
              <>
                {data && data.email && <p>{`Hello, ${data.email}`}</p>}
                <br />
                <Link onClick={() => handleLogout()} to="/login">
                  Logout
                </Link>
              </>
            )}
          </NormalText>
        </Stack>
      </AppContainer>
    </MainLayout>
  );
};

export default HomePage;
