/**
=========================================================
* Showcase page for Advanced Table Features
=========================================================
*/

// @mui material components
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

// Material Dashboard 2 React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

// The advanced table component we built
import AdvancedV8Table from "components/AdvancedV8Table";

function TableFeatures() {
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox pt={6} pb={3}>
        <Grid container spacing={6}>
          {/* Fully Featured Table */}
          <Grid item xs={12}>
            <Card>
              <MDBox
                mx={2}
                mt={-3}
                py={3}
                px={2}
                variant="gradient"
                bgColor="info"
                borderRadius="lg"
                coloredShadow="info"
              >
                <MDTypography variant="h6" color="white">
                  Fully Featured Table
                </MDTypography>
              </MDBox>
              <MDBox pt={3}>
                <AdvancedV8Table />
              </MDBox>
            </Card>
          </Grid>

          {/* Minimalist Table */}
          <Grid item xs={12}>
            <Card>
              <MDBox
                mx={2}
                mt={-3}
                py={3}
                px={2}
                variant="gradient"
                bgColor="secondary"
                borderRadius="lg"
                coloredShadow="secondary"
              >
                <MDTypography variant="h6" color="white">
                  Minimalist Table (Features Disabled)
                </MDTypography>
              </MDBox>
              <MDBox pt={3}>
                <AdvancedV8Table
                  enableSorting={false}
                  enableColumnFilters={false}
                  enablePagination={false}
                  enableRowSelection={false}
                />
              </MDBox>
            </Card>
          </Grid>
        </Grid>
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}

export default TableFeatures;
