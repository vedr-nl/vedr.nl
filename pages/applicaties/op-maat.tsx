import type { NextPage } from 'next'
import Head from 'next/head'
import styles from '../../styles/Home.module.css'
import { client } from "../../utility/useContentful";

import ResponsiveAppBar from '../../components/responsiveAppBar'
import Footer from '../../components/footer'
import Hero from '../../sections/general/hero'
import Information from '../../sections/general/information'
import HelpCompanyFurther from '../../sections/home/help-company-further';
import ExtraInformation from '../../sections/general/extraInformation';
import React from 'react';
import { Box, Grid, Typography, useMediaQuery, useTheme } from '@mui/material';
import Image from 'next/image';

export async function getStaticProps() {
  const reviews = await client.getEntries({
    content_type: "reviews",
  });

  return {
    props: {
      reviews: reviews.items,
    },
  };
}

const OpMaat: NextPage = ({reviews}:any) => {  

  const heroContent = {
    title: "Applicatie op maat",
    description: "Wij leveren maatwerk software om processen binnen jouw bedrijf makkelijker of beter te maken",
  };

  const informationContent = {
    titleLeft: "Wat we doen",
    descriptionLeft: "Heb jij een idee voor een digitaal product dat je wilt laten uitwerken tot werkelijkheid? Wij kunnen je daarbij helpen. We zijn goed in het ontwikkelen van software en gebruiken daarvoor onze programmeerkennis van .NET, Angular en React. Ook staan we voor je klaar om een design te maken, volledig op maat. We vinden niks belangrijker dan kwaliteit en goed contact met onze klanten, daarom houden we tijdens de realisatie en nadien nauw contact over de ontwikkelingen binnen het project.",
    titleRight: "Voor wie",
    descriptionRight: "Voor ondernemers die toe zijn aan ideeën hebben die een maatwerk oplossing vereisen. Lees zeker eens wat we voor je kunnen doen hieronder en neem vrijblijvend contact met ons op om het project te bespreken.",
  };
  
  const extraInformationContent = {
    title: "Onze kennis",
    intro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla. "  
  };

  const theme = useTheme();
  const greaterThanMed = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <div className={styles.container}>
      <Head>
        <title>Webapplicatie op maat | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Webapplicatie op maat | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta property="og:url" content="https://vedr.nl/applicaties/op-maat"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/applicaties/op-maat"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>

      <main className={styles.main}>
        <Hero content={heroContent}></Hero>
        <Information content={informationContent} />
        <ExtraInformation content={extraInformationContent} />

        {greaterThanMed ? 
        <Box width={'1200px'} height={'1000px'} className="image-box-no-specified-height">
          <Image src={"/werkwijze.svg"} alt={"Werkwijze bij Vedr voor een applicatie op maat"} fill></Image>
        </Box>:   
        <Box width={{xs:'350px', sm:'450px', md:'600px', lg: '900px'}} height={'600px'} className="image-box-no-specified-height">
          <Image src={"/mobile-werkwijze.svg"} alt={"Werkwijze bij Vedr voor een applicatie op maat"} fill></Image>
        </Box>
        }   


        
        <HelpCompanyFurther content={reviews} />
      </main>

      <footer>
        <Footer/>
      </footer>
    </div>
  )
}

export default OpMaat
