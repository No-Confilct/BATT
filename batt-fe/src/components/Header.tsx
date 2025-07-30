import { Box, Input, Tab, TabList, Tabs, IconButton, Breadcrumbs, Link } from "@mui/joy";
import { useNavigate, useLocation } from "react-router-dom";
import React, { useState } from "react";
import { Search } from "@mui/icons-material";


const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname;
  const tabMap = ["/", "/transfer"];
  const currentTab = tabMap.indexOf(currentPath);

  const [searchInput, setSearchInput] = useState<string>('')

  // temp data 
  const [isLoggedin, setIsLoggedin] = useState<boolean>(true)
  // const [isLoggedin, setIsLoggedin] = useState<boolean>(false)
  const [battPoint, setBattPoint] = useState<number>(9999)
  // temp end

  return (
    <Box
      sx={{
        boxSizing: "border-box",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifySelf: "center",
        m: 0,
        mt: "20px",
        p: 0
      }}
    >
      <Box
        sx={{
          width: "1152px",
          height: "80px",
          p: 0,
          m: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box onClick={() => navigate("/")} >
          <img src="logo imgae path" alt="BATT logo image" />
        </Box>
        <Box>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              // temp
              alert(`검색어 테스트: ${searchInput}`)
              // temp end
            }}
          >
            <Input
              placeholder="공연명을 입력해 주세요"
              variant="soft"
              size="md"
              sx={{
                width: "400px",
                "--Input-focusedThickness": 0,
              }}
              endDecorator={<IconButton type="submit" color="neutral"><Search /></IconButton>}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </form>
        </Box>
        <Box>
          {isLoggedin ?
            <Breadcrumbs separator="" sx={{ "--Breadcrumbs-gap": "10px" }}>
              <Link sx={{ color: "#755345" }} >{battPoint.toLocaleString('ko-KR')} BATT</Link>
              <Link color="neutral">마이 페이지</Link>
              <Link color="neutral">로그아웃</Link>
            </Breadcrumbs> :
            <Breadcrumbs>
              <Link color="neutral">로그인</Link>
            </Breadcrumbs>
          }
        </Box>
      </Box>
      <Box
        sx={{
          width: "100%",
          height: "80px",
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
              height: "80px",
              justifyContent: "center",
            }}
            underlinePlacement="top"
          >
            <Tab
              variant="plain"
              sx={{
                bgcolor: "transparent",
                "&.Mui-selected": { bgcolor: "transparent", fontWeight: "bold" },
              }}
              indicatorPlacement="top"
            >
              홈
            </Tab>
            <Tab
              variant="plain"
              sx={{
                bgcolor: "transparent",
                "&.Mui-selected": { bgcolor: "transparent", fontWeight: "bold" },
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