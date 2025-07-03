import { Box, Button, Divider, Rating, styled, Typography } from "@mui/material";
import Link from "next/link";
import ReviewComponent from "../../components/reviews";
import colors from "../../styles/theme/colors";
import fontColor from "../../styles/theme/fontColor";
import ReviewCarousel from "../../components/review-carousel";

const StyledRating = styled(Rating)({
  "& .MuiRating-iconFilled": {
    color: "#FF6565",
  },
});

const HelpCompanyFurther = ({ content }: any) => {
  return (
    <Box
      sx={{
        display: "flex",
        maxWidth: { xs: "70%", lg: "1200px", xl: "1400px" },
        mt: { xs: "4rem", md: "12rem" },
        flexDirection: { xs: "column-reverse", md: "row" },
      }}
    >
      <Box
        sx={{
          width: { xs: "100%", md: "50%" },
          pr: { xs: "0rem", md: "7rem" },
          textAlign: { xs: "center", md: "start" },
        }}
      >
        <Typography variant="h2">
          Helpen wij jouw bedrijf ook{" "}
          <span style={{ color: fontColor.accent }}>vedr</span>?
        </Typography>
        <Typography>
          Durf jij het avontuur te gaan? Neem dan snel contact met ons op om de
          mogelijkheden te bespreken.
        </Typography>
        <Link href="/contact">
          <Button variant="dark" sx={{ mt: "2rem" }}>
            Neem contact op
          </Button>
        </Link>
      </Box>
      <Box
        sx={{
          width: { xs: "100%", md: "50%" },
          mt: { xs: "3rem", md: "0rem" },
          mb: { xs: "3rem", md: "0rem" },
        }}
      >
        <ReviewComponent show={1} infiniteLoop>
          {content.map((object: any, index: number) => {
            return (
              <Box key={index}>
                <Box>
                  <Box m={"auto"} maxWidth={"80%"} textAlign="center">
                    <Typography variant="h3" mb={"5px"}>
                      {object.fields.name}
                    </Typography>
                    <Typography>{object.fields.function}</Typography>
                    <Divider
                      sx={{
                        width: "20%",
                        margin: "auto",
                        border: `1.8px ${colors.primary["500"]} solid`,
                        background: colors.primary["500"],
                        mt: "0.5rem",
                        mb: "1rem",
                      }}
                    />
                    <Typography mb={"1rem"}>{object.fields.review}</Typography>
                    <StyledRating
                      name="half-rating"
                      defaultValue={object.fields.rating}
                      precision={0.5}
                      readOnly
                    />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </ReviewComponent>
      </Box>
    </Box>
  );
};

export default HelpCompanyFurther;