import {
  Box,
  Input,
  Tab,
  TabList,
  Tabs,
  IconButton,
  Breadcrumbs,
  Link,
} from "@mui/joy";
import { useNavigate, useLocation } from "react-router-dom";
import React, { useState } from "react";
import { Search } from "@mui/icons-material";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname;
  const tabMap = ["/", "/transfer"];
  const currentTab = tabMap.indexOf(currentPath);

  const [searchInput, setSearchInput] = useState<string>("");

  // temp data
  // const [isLoggedin, setIsLoggedin] = useState<boolean>(true);
  const isLoggedin = true
  // // const [isLoggedin, setIsLoggedin] = useState<boolean>(false)
  // const [battPoint, setBattPoint] = useState<number>(9999);
  const battPoint = 9999
  // temp end

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      const keyword = searchInput.trim();
      setSearchInput("");
      navigate(`/search?query=${encodeURIComponent(keyword)}`);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1440px",
        mx: "auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifySelf: "center",
        p: 0,
      }}
    >
      <Box
        sx={{
          width: "90%",
          height: "60px",
          m: 0,
          p: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box onClick={() => navigate("/")}>
          <img src="/images/Logo.png" alt="BATT 캐릭터" height="40px" />
          <img src="/images/Logo(BATT).png" alt="BATT 로고 " height="40px" />
        </Box>
        <Box
          sx={{
            width: "30%",
            minWidth: "100px",
            maxWidth: "432px",
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <form onSubmit={handleSearchSubmit}>
            <Input
              placeholder="공연명을 입력해 주세요"
              value={searchInput}
              variant="soft"
              size="md"
              sx={{
                width: "100%",
                "--Input-focusedThickness": 0,
              }}
              endDecorator={
                <IconButton type="submit" color="neutral">
                  <Search />
                </IconButton>
              }
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </form>
        </Box>
        <Box>
          {isLoggedin ? (
            <Breadcrumbs separator="" sx={{ "--Breadcrumbs-gap": "10px" }}>
              <Link sx={{ color: "#755345" }} level="title-sm">
                {battPoint.toLocaleString("ko-KR")} BATT
              </Link>
              <Link color="neutral" level="title-sm">
                마이 페이지
              </Link>
              <Link color="neutral" level="title-sm">
                로그아웃
              </Link>
            </Breadcrumbs>
          ) : (
            <Breadcrumbs>
              <Link color="neutral" level="title-sm">
                로그인
              </Link>
            </Breadcrumbs>
          )}
        </Box>
      </Box>
      <Box
        sx={{
          width: "100%",
          height: "60px",
          m: 0,
          p: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Tabs
          aria-label="tabs"
          size="lg"
          value={currentTab}
          sx={{
            "--Tabs-spacing": "25px",
            bgcolor: "transparent",
          }}
          onChange={(_, v) => navigate(tabMap[v as number])}
        >
          <TabList
            sx={{
              height: "60px",
              justifyContent: "center",
            }}
            underlinePlacement="top"
          >
            <Tab
              variant="plain"
              sx={{
                bgcolor: "transparent",
                "&.Mui-selected": {
                  bgcolor: "transparent",
                  fontWeight: "bold",
                },
              }}
              indicatorPlacement="top"
            >
              홈
            </Tab>
            <Tab
              variant="plain"
              sx={{
                bgcolor: "transparent",
                "&.Mui-selected": {
                  bgcolor: "transparent",
                  fontWeight: "bold",
                },
              }}
              indicatorPlacement="top"
            >
              양도
            </Tab>
          </TabList>
        </Tabs>
      </Box>
    </Box>
  );
};

export default Header;
