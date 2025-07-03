import type { NextPage } from 'next'
import Head from 'next/head'
import styles from '../../styles/Home.module.css'
import { client } from "../../utility/useContentful";
import React from 'react';

import ResponsiveAppBar from '../../components/responsiveAppBar'
import Footer from '../../components/footer'
import Hero from '../../sections/general/hero'
import Information from '../../sections/general/information'
import HelpCompanyFurther from '../../sections/home/help-company-further';
import { Box, Typography, Grid } from '@mui/material';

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
    title: "Website op maat",
    description: "Laat ons je overtuigen om te kiezen voor de hoogste kwaliteit",
  };

  const informationContent = {
    titleLeft: "Wat we doen",
    descriptionLeft: "Allereerst gaan we luisteren naar wat jij voor ogen hebt. Hier maken wij een prachtig design voor, dat uniek is en naar wens. Deze website realiseren wij, zodat deze er uitziet als op het design. We werken niet met WordPress, maar bouwen de website vanaf nul met code. We zorgen dat jij zonder technische kennis secties op de website kan aanpassen.",
    titleRight: "Voor wie",
    descriptionRight: "Wij raden dit type website aan, wanneer jij de volgende stap wilt zetten met je bedrijf en je jezelf graag wilt onderscheiden van concurrentie. Een snelle website brengt vele voordelen met zich mee. Ook bied een website op maat veel uitbreidingsmogelijkheden voor in de toekomst.",
  };

  const benefitsContent = {
    benefits: [
      {title: "1. Snelheid", description: `Wij bouwen onze websites met het framework Next.js, dit is onvoorstelbaar snel. Zeker als je dit gaat vergelijken met een site gebouwd in WordPress. Snelheid is erg belangrijk voor je ranking in de Google resultaten, maar ook voor de website bezoekers! Als het te lang duurt voor een site laad, haken veel mensen af, waardoor je mogelijk klanten misloopt.\n\nNog een voordeel aan Next.js is dat het gebruik maakt van voordelige caching. Caching slaat de website op in je cookies, zodat niet elke keer alle content opnieuw moet worden opgehaald. Dit is in WordPress ook zo, maar elke keer worden er alsnog een hoop functies aangeroepen die je site drastisch vertragen.\n\nGoogle meet de snelheid, van een goed gebouwde WordPress website, tussen de 50-80 op prestatie, terwijl een Next.js website al snel tussen de 85-100 ligt!`},
      {title: "2. Gemak", description: `WordPress is natuurlijk bedoelt voor het publiceren van blogs die je zonder enige programmeerkennis kan toevoegen. In een website die gebouwd is met code is dat niet direct mogelijk, maar door onze integratie met Contentful wel!\n\nContentful zorgt ervoor dat jij via een erg gemakkelijke website zelf content kan toevoegen dat direct op je site getoond wordt. Ook komt hier weer het aspect snelheid bij kijken. Het laad namelijk vele malen sneller in, doordat de website alleen de nieuwe content erbij laad en niet zoals WordPress allemaal functies telkens opnieuw aanroept.`}, 
      {title: "3. Onderhoud", description: `Aan een website als WordPress heb je veel onderhoud, wekelijks komen er updates uit die je moet installeren. Aan een website gebouwd in code en in dit geval Next.js heb je weinig tot geen onderhoud.\n\nAf en toe komen hier uiteraard nieuwe versies voor uit, maar dit is zeker niet wekelijks en zorgen niet direct voor kwetsbaarheden waar hackers naar op zoek zijn.`}, 
      {title: "4. Uniek", description: `Doordat wij de website volledig op maat bouwen, heb je een unieke site. Samen met jou maken we een design voor je website die we volledig omzetten in code dat resulteert in een prachtige resultaat!`}, 
    ]
  }
  
  return (
    <div className={styles.container}>
      <Head>
        <title>Website op maat | Vedr - Internetbureau in Zeeland</title>
        <meta
          name="description"
          content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"
        />
        <meta
          name="robots"
          content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"
        />
        <meta property="og:locale" content="nl_NL" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Website op maat | Vedr - Internetbureau in Zeeland"
        />
        <meta
          property="og:description"
          content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"
        />
        <meta property="og:url" content="https://vedr.nl/website/op-maat" />
        <meta property="og:site_name" content="Vedr" />
        <link rel="canonical" href="https://vedr.nl/website/op-maat"></link>
        <link rel="icon" href="/icon-rond.svg" />
      </Head>
      <ResponsiveAppBar />

      <main className={styles.main}>
        <Hero content={heroContent}></Hero>
        <Information content={informationContent} />

        <Box
          className="container"
          sx={{
            margin: "auto",
            mt: "8rem",
            pl: { xs: "20px", sm: "120px" },
            pr: { xs: "20px", sm: "120px" },
          }}
        >
          <Typography variant="h2">De voordelen</Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              flexWrap: "wrap",
              gap: 6, // spacing between items
              mt: 4,
            }}
          >
            {benefitsContent.benefits.map((item: any, index: number) => (
              <Box
                key={index}
                sx={{
                  flex: { md: "0 0 50%" }, // 2 columns on md+
                  mb: { xs: 4, md: 0 },
                }}
              >
                <Typography variant="h3">{item.title}</Typography>
                <Typography whiteSpace="pre-line">
                  {item.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <HelpCompanyFurther content={reviews} />
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default OpMaat
