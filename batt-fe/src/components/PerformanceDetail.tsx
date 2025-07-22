import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import performanceInfo from "../assets/images/memphis_info.jpg";
import PerformanceReview from "./PerformanceReview";
import SalesInfo from "./SalesInfo";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          position: "sticky",
          top: 0,
          backgroundColor: "white",
          zIndex: 10,
        }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
          textColor="inherit"
          sx={{
            "& .MuiTabs-indicator": {
              backgroundColor: "black", // 하단 인디케이터 색상
            },
            "& .MuiTab-root.Mui-selected": {
              color: "black", // 선택된 탭의 텍스트 색상
              fontWeight: "bold",
            },
          }}
        >
          <Tab label="공연정보" {...a11yProps(0)} />
          <Tab label="판매정보" {...a11yProps(1)} />
          <Tab label="관람후기" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <img src={performanceInfo} alt="performanceInfo" />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <SalesInfo />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <PerformanceReview />
      </CustomTabPanel>
    </Box>
  );
}
