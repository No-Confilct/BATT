import { AspectRatio, Box, Button, Typography, Link } from "@mui/joy";
import React from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "600px",
        mx: "auto",
        p: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 사이트 로고 */}
      <Box
        sx={{
          width: "90%",
          maxWidth: "230px",
          p: "100px 32px 0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          alignContent: "center",
        }}
      >
        <img src="/images/Logo.png" alt="BATT 캐릭터 로고" width="100%" />
        <img src="/images/Logo(BATT).png" alt="BATT 로고" width="100%" />
      </Box>
      {/* 로그인 방식 선택 */}
      <Box
        sx={{
          width: "90%",
          maxWidth: "536px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          mt: "80px",
        }}
      >
        <Button
          variant="outlined"
          color="neutral"
          sx={{
            width: "100%",
            p: "12px 16px",
          }}
        >
          <Typography
            sx={{
              position: "relative",
              width: "100%",
              fontSize: "16px",
            }}
          >
            <img
              src="/src/assets/images/logo_kakao_20.svg"
              style={{ position: "absolute", left: 0 }}
            />
            카카오로 시작하기
          </Typography>
        </Button>
        <Button
          variant="outlined"
          color="neutral"
          sx={{
            width: "100%",
            p: "12px 16px",
          }}
        >
          <Typography
            sx={{
              position: "relative",
              width: "100%",
              fontSize: "16px",
            }}
          >
            <img
              src="/src/assets/images/logo_naver_20.svg"
              style={{ position: "absolute", left: 0 }}
            />
            네이버로 시작하기
          </Typography>
        </Button>
      </Box>
      <Link
        color="neutral"
        underline="hover"
        href={document.referrer}
        sx={{
          mt: "20px",
        }}
      >
        돌아가기
      </Link>
    </Box>
  );
};

export default LoginPage;
