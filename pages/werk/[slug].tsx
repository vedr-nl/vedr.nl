import { NextPage } from "next"
import Head from "next/head"
import React from 'react';

import colors from "../../styles/theme/colors"
import fontColors from "../../styles/theme/fontColor"
import styles from '../../styles/Home.module.css'
import { Box, Typography } from "@mui/material"

import { client } from "../../utility/useContentful"
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { BLOCKS, INLINES } from "@contentful/rich-text-types";
import * as Unicons from '@iconscout/react-unicons';

import ResponsiveAppBar from "../../components/responsiveAppBar"
import Hero from "../../sections/general/hero"
import IconNextToText from "../../components/icon-next-to-text"
import { HelpCompanyFurther } from "../../sections/home"
import Footer from "../../components/footer"

export async function getStaticPaths() {
    const cases = await client.getEntries({
        content_type: "cases",
      });

    const paths = cases.items.map((item:any) => {
      return {
        params: {
          slug: item.fields.slug 
        }
      }
    })

    return {
        paths,
        fallback: false
    }
}

export async function getStaticProps({ params }:any) {
    const { items } = await client.getEntries({
        content_type: "cases",
        'fields.slug': params.slug
      });
    const reviews = await client.getEntries({
      content_type: "reviews",
    });

      return {
        props: { 
          cases: items[0],
          reviews: reviews.items,
        }
      }
}

const renderOptions = {
  renderNode: {
    [INLINES.EMBEDDED_ENTRY]: (node:any, children:any) => {
      // target the contentType of the EMBEDDED_ENTRY to display as you need
      if (node.data.target.sys.contentType.sys.id === "blogPost") {
        return (
          <a href={`/blog/${node.data.target.fields.slug}`}>            
          {node.data.target.fields.title}
          </a>
        );
      }
    },
    [BLOCKS.EMBEDDED_ENTRY]: (node:any, children:any) => {
      // target the contentType of the EMBEDDED_ENTRY to display as you need
      if (node.data.target.sys.contentType.sys.id === "codeBlock") {
        return (
          <pre>
            <code>{node.data.target.fields.code}</code>
          </pre>
        );
      }

      if (node.data.target.sys.contentType.sys.id === "videoEmbed") {
        return (
          <iframe
            src={node.data.target.fields.embedUrl}
            height="100%"
            width="100%"
            frameBorder="0"
            scrolling="no"
            title={node.data.target.fields.title}
            allowFullScreen={true}
          />
        );
      }
    },

    [BLOCKS.EMBEDDED_ASSET]: (node:any, children:any) => {
      // render the EMBEDDED_ASSET as you need
      return (
        <img
          src={`https://${node.data.target.fields.file.url}`}
          className="case-image-incase"
          alt={node.data.target.fields.description}
        />
      );
    },
  },
};

const Werk: NextPage = ({cases, reviews}:any) => {  

    const { title, category, customerName, caseDescription, image, introShort, slug, websiteUrl } = cases.fields

    const heroContent = {
      title: title,
      description: introShort,
    }

    const infoContent = {
      leftIcon: <Unicons.UilUserCircle width={'50px'} height={'50px'} />,
      leftText: customerName,
      leftUrlKind: 'null',
      rigthIcon: <Unicons.UilGlobe width={'50px'} height={'50px'} />,
      rightText: websiteUrl,
      rightUrlKind: 'https://'
    }

    let url = "https://vedr.nl/werk/" + slug
    let ogTitle = title + " | Vedr - Internetbureau in Zeeland"
    return (
      <div className={styles.container}>
      <Head>
        <title>{title} | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content={ogTitle}/>
        <meta property="og:description" content="Aangenaam! Wij zijn Jarno en Joey en onze passie ligt bij computers. Wij zijn goed in het maken van websites en willen jou daar graag bij helpen."/>
        <meta property="og:url" content={url}/>
        <meta property="og:site_name" content="Vedr"/>
        <meta property="og:image" content="/icon-rond.svg"/>
        <meta property="og:image:secure_url" content="/icon-rond.svg"/>
        <meta property="og:image:width" content="500"/>
        <meta property="og:image:height" content="500"/>
        <meta property="og:image:alt" content="Logo Vedr Rond"/>
        <meta property="og:image:type" content="vector"/>
        <link rel="canonical" href={url}></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>
  
        <main className={styles.main}>
          <Hero content={heroContent} />
          <IconNextToText content={infoContent} />
          <Box className="case-category-box" bgcolor={colors.primary['500']} color={fontColors.secondary}>
            <Typography>{category}</Typography>
          </Box>

          <Box 
          className="background-box" 
          sx={{ 
              background: colors.primary['500'],
              pl: {xs: '20px', sm: '120px'},
              pr: {xs: '20px', sm: '120px'},
              mt: '12rem',
              }}>
          <Box sx={{ display: 'flex' }}>
              <Box 
              className="image-box-no-specified-height"
              sx={{ 
                  margin: 'auto', 
                  mt: '-5rem', 
              }}>
                  <img src={image.fields.file.url} alt={image.fields.title} className="case-image" />
              </Box>
            </Box>
          </Box>

          <Box className="container" sx={{
            mt: '2rem',
            pl: {xs: '20px', sm: '120px'},
            pr: {xs: '20px', sm: '120px'},
            width: {xs: '100%', md: '80%', lg:'60%'},
            textAlign: 'center'
          }}>
            {documentToReactComponents(caseDescription, renderOptions)}
          </Box>

          <HelpCompanyFurther content={reviews} />

        </main>

        <footer>
        <Footer/>
      </footer>
  
      </div>
    )
  }
  
  export default Werk