import type { NextPage } from 'next'
import Head from 'next/head'
import styles from '../../styles/Home.module.css'
import { client } from "../../utility/useContentful";
import React from 'react';

import ResponsiveAppBar from '../../components/responsiveAppBar'
import Footer from '../../components/footer'
import Hero from '../../sections/general/hero';
import Information from '../../sections/general/information';
import PriceCard from '../../components/priceCard';
import * as Unicons from '@iconscout/react-unicons';
import { Box, Typography } from '@mui/material';
import { Expertises } from '../../sections/diensten';
import { HelpCompanyFurther } from '../../sections/home';
import fontColors from '../../styles/theme/fontColor';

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

const Hosting: NextPage = ({reviews}:any) => {  
  const iconSize = '30px';
  const iconColor = '#FF6565';

  const heroContent = {
    title: "Hosting",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
  };

  const informationContent = {
    titleLeft: "Wat we doen",
    descriptionLeft: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
    titleRight: "Voor wie",
    descriptionRight: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sagittis dui nec dignissim pretium. Etiam sit amet erat non eros molestie fringilla.",
  };

  const priceCardContent = {
    cards : [
      {
        title: "Vedr Starter",
        description: "Ideaal voor kleinschalige websites (Ook voor WordPress blogs)",
        price: "4,99",
        primarySpecifications: [
          {
            icon: <Unicons.UilCloudCheck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "2GB SSD Opslag"
          },
          {
            icon: <Unicons.UilGlobe width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Plaats voor 1 domein"
          },
          {
            icon: <Unicons.UilEnvelope width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief zakelijke e-mail"
          },
          {
            icon: <Unicons.UilCommentAltQuestion width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Actieve support"
          },
          {
            icon: <Unicons.UilTruck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Gratis verhuisservice"
          },
          {
            icon: <Unicons.UilLock width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief SSL"
          },
        ],
        secondarySpecifications: [
          {
            icon: <Unicons.UilEnvelopes width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "10 e-mailadressen"
          },
          {
            icon: <Unicons.UilExchangeAlt width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "25GB dataverkeer"
          },
          {
            icon: <Unicons.UilFolderPlus width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "10 subdomeinen"
          },
          {
            icon: <Unicons.UilDatabase width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "1 database"
          },
          {
            icon: <Unicons.UilCube width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Alle CMS installatie met 1 klik"
          },
          {
            icon: <Unicons.UilLockAccess width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "DDoS protectie"
          },
        ],
      },
      {
        title: "Vedr Medium",
        description: "Perfect voor professionelere websites of kleine webshops",
        price: "9,99",
        primarySpecifications: [
          {
            icon: <Unicons.UilCloudCheck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "5GB SSD Opslag"
          },
          {
            icon: <Unicons.UilGlobe width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Plaats voor 3 domein"
          },
          {
            icon: <Unicons.UilEnvelope width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief zakelijke e-mail"
          },
          {
            icon: <Unicons.UilCommentAltQuestion width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Actieve support"
          },
          {
            icon: <Unicons.UilTruck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Gratis verhuisservice"
          },
          {
            icon: <Unicons.UilLock width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief SSL"
          },
        ],
        secondarySpecifications: [
          {
            icon: <Unicons.UilEnvelopes width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "20 e-mailadressen"
          },
          {
            icon: <Unicons.UilExchangeAlt width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "250GB dataverkeer"
          },
          {
            icon: <Unicons.UilFolderPlus width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "50 subdomeinen"
          },
          {
            icon: <Unicons.UilDatabase width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "3 database"
          },
          {
            icon: <Unicons.UilCube width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Alle CMS installatie met 1 klik"
          },
          {
            icon: <Unicons.UilLockAccess width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "DDoS protectie"
          },
        ],
      },
      {
        title: "Vedr Pro",
        description: "Voor de complexere websites of de grotere webshops",
        price: "14,99",
        primarySpecifications: [
          {
            icon: <Unicons.UilCloudCheck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "10GB SSD Opslag"
          },
          {
            icon: <Unicons.UilGlobe width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Plaats voor 5 domein"
          },
          {
            icon: <Unicons.UilEnvelope width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief zakelijke e-mail"
          },
          {
            icon: <Unicons.UilCommentAltQuestion width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Actieve support"
          },
          {
            icon: <Unicons.UilTruck width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Gratis verhuisservice"
          },
          {
            icon: <Unicons.UilLock width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Inclusief SSL"
          },
        ],
        secondarySpecifications: [
          {
            icon: <Unicons.UilEnvelopes width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "40 e-mailadressen"
          },
          {
            icon: <Unicons.UilExchangeAlt width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Onbeperkt dataverkeer"
          },
          {
            icon: <Unicons.UilFolderPlus width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "100 subdomeinen"
          },
          {
            icon: <Unicons.UilDatabase width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "4 database"
          },
          {
            icon: <Unicons.UilCube width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "Alle CMS installatie met 1 klik"
          },
          {
            icon: <Unicons.UilLockAccess width={iconSize} height={iconSize} style={{ color: {iconColor} }} />,
            name: "DDoS protectie"
          },
        ],
      },
    ]
  }

  const expertisesContent = {
    expertises: [
      {
        id: "opslag",
        image: {src: "/icons/cloud-check-thin.svg", alt:"Opslag"},
        title: "Opslag",
        description: "Alle inhoud op je website moet worden opgeslagen, dit gebeurd op onze server. Het is belangrijk dat je voldoende ruimte hebt om al je inhoud (afbeeldingen, video’s en pagina’s) op te kunnen slaan. Wij gebruiken een SSD (Solid State Drive), deze is tot 5x sneller dan een gewone harde schijf. Dit zorgt voor hele snelle laadtijden.",
        pageItems: [
        ],
      },
      {
        id: "domein",
        image: {src: "/icons/globe-thin.svg", alt:"Domein en SSL"},
        title: "Domeinen en SSL",
        description: "Met een domeinnaam kun je gevonden worden op het internet. Dit is de eerste stap om je website online te zetten. SSL is een certificaat dat zorgt voor een beveiligde verbinding tussen jouw website en het internet en het beveiligd de gegevens.",
        pageItems: [],
      },
      {
        id: "email",
        image: {src: "/icons/envelope-thin.svg", alt:"Email"},
        title: "E-mail",
        description: "We zorgen voor een zakelijke e-mailadres dat eindigd met jouw gekozen domeinnaam. Je kan deze bekijken vanuit jouw eigen mail programma. Wij gebruiken een SSD (Solid State Drive), deze is tot 5x sneller dan een gewone harde schijf. Dit zorgt voor hele snelle laadtijden.",
        pageItems: [],
      },
      {
        id: "ddos",
        image: {src: "/icons/lock-access-thin.svg", alt:"Ddos protectie"},
        title: "DDoS protectie",
        description: "Met een (Distributed) Denial-of-Service-aanval (DDoS–aanval) wordt de capaciteit van de server aangevallen. Het resultaat van deze aanval is dat de websites die op de server staan slecht of helemaal niet meer bereikbaar zijn. De servers die wij gebruiken zijn hier optimaal voor beschermd.",
        pageItems: [],
      },
      {
        id: "database",
        image: {src: "/icons/database-thin.svg", alt:"Database"},
        title: "Database",
        description: "In een database worden al je gegevens van je website opgeslagen. Dit zijn bijvoorbeeld de artikelen van je webshop zijn of de account gegevens van je WordPress website.",
        pageItems: [],
      },
      {
        id: "backup",
        image: {src: "/icons/backup-thin.svg", alt:"Backup"},
        title: "Back-up",
        description: "Dit is een reservekopie van je website en database. In zo een kopie worden alle gegevens opgeslagen.",
        pageItems: [],
      },
      {
        id: "verhuisservice",
        image: {src: "/icons/truck-thin.svg", alt:"Verhuisservice"},
        title: "Verhuisservice",
        description: "Als je al een website hebt en je deze bij ons wilt laten hosten, regelen wij gratis het overzetten.",
        pageItems: [],
      },
      {
        id: "support",
        image: {src: "/icons/comment-question-thin.svg", alt:"Support"},
        title: "Support",
        description: "Via onze admin controle pagina houden wij je website in de gaten of deze goed blijft draait. We staan altijd voor je klaar, voor al je vragen en helpen je hierbij graag.",
        pageItems: [],
      },
    ]
  };
  
  return (
    <div className={styles.container}>
      <Head>
        <title>Hosting | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Hosting | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta property="og:url" content="https://vedr.nl/website/hosting"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/website/hosting"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>

      <main className={styles.main}>
        <Hero content={heroContent}></Hero>
        <Information content={informationContent} />

        <Box
        sx={{
          marginTop: '8rem',
          display: 'flex',
          flexDirection: {xs: 'column', md: 'row'},
          pl: {xs: '20px', lg: '120px'},
          pr: {xs: '20px', lg: '120px' }
        }}>
        {priceCardContent.cards.map((card:any) => (
            <PriceCard content={card} key={card.title} />
            ))}
        </Box>

        <Box className="background-box cta-hosting" mt={'8rem'} textAlign={'center'}>
          <Box pt={'4rem'} color={fontColors.secondary}>
            <Typography variant='h4' lineHeight={'0px!important'} fontWeight={600}>Lees hieronder meer over de inhoud van de hostingpakketten</Typography>
            <Typography>Voor meer vragen kun je altijd bij ons terecht!</Typography>
          </Box>

        </Box>

        <Expertises content={expertisesContent} />
        <HelpCompanyFurther content={reviews} />

      </main>

      <footer>
        <Footer/>
      </footer>
    </div>
  )
}

export default Hosting
