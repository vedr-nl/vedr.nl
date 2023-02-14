import type { NextPage } from 'next'
import Head from 'next/head'
import React from 'react';

import ResponsiveAppBar from '../components/responsiveAppBar'
import styles from '../styles/Home.module.css'
import { Aangenaam, Aanpak, VisieMissie } from '../sections/over-ons'
import Footer from '../components/footer'

const OverOns: NextPage = () => {

  const aangenaamContent = {
    title: "Aangenaam",
    description: "Wij zijn goed in het maken van websites en willen jou daar graag bij helpen. Samen met jou gaan we het avontuur aan om je wensen te realiseren en uit te breiden naar een website die werkt op alle devices, SEO geoptimaliseerd is en snelle laadtijden heeft. Naast het bouwen van websites bieden wij ook de mogelijkheid om deze te hosten.",
    employees: [
      {name: "Jarno Bakker", description: `Strategisch directeur\njarno@vedr.nl`, image: { src: "/JarnoBakker2.jpeg", alt: "Jarno Bakker, strategisch directeur bij Vedr" }},
      {name: "Joey de Jonge", description: `Creatief directeur\njoey@vedr.nl`, image: { src: "/JoeyDeJonge.jpeg", alt: "Joey de Jonge, creatief directeur bij Vedr" }}
    ]
  };

  const visieMissieContent = {
    values: [
      {title: "Onze missie", description: "Wij willen graag ondernemers helpen op gebied van bereik door middel van een website. Aangezien alles tegenwoordig via internet gebeurd, is een website sinds een aantal jaar het nieuwe visitekaartje."},
      {title: "Onze visie", description: "We doen er alles aan om het gehele traject zo interessant mogelijk te maken en de klant er zo veel mogelijk erbij te betrekken. Hierdoor is het eindproduct geheel naar wens, precies zoals de klant het voor ogen had."}
  ]};

  const aanpakContent = {
    image: { src: "/aanpak.svg", alt: "Aanpak bij Vedr" },
    intro: "Graag geven we je alvast een kijkje in onze werkwijze, uiteraard leggen we dit nogmaals uit als je interesse hebt in één van onze diensten.",
    description: "Wij maken jouw wensen tot werkelijkheid. Jouw idee is ons streven. Samen gaan we aan de slag om al je wensen te realiseren. Pas wanneer jij tevreden bent, zit ons werk er op. Nadien ondersteunen we je graag verder.",
    points: [
      { title: "1. Analyseren", description: "We gaan aan de hand van jouw verzoek analyseren wat het beste voor jou zal werken en stellen een offerte op." },
      { title: "2. Gesprek", description: "We laten aan jou weten wat wij hebben gevonden en bespreken of we de geschikte partij zijn voor elkaar." },
      { title: "3. Realisatie", description: "Na akkoord gaan wij aan de slag en proberen we je versteld te laten staan van het eindresultaat!" },
      { title: "4. Oplevering", description: "Eenmaal klaar bespreken we met jou of dit is wat je voor ogen had. Niet het geval? Dan passen we dat graag aan!" },
    ]
  }

  
    return (
      <div className={styles.container}>
      <Head>
        <title>Wie zijn wij | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Wie zijn wij | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta property="og:url" content="https://vedr.nl/over-ons"/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href="https://vedr.nl/over-ons"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>
  
        <main className={styles.main}>
        
        <Aangenaam content={aangenaamContent} />
        <VisieMissie content={visieMissieContent}/>
        <Aanpak content={aanpakContent} /> 
  
        </main>

        <footer>
        <Footer/>
      </footer>
  
      </div>
    )
  }
  
  export default OverOns