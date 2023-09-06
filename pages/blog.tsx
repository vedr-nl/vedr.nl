import type { NextPage } from 'next'
import Head from 'next/head'
import ResponsiveAppBar from '../components/responsiveAppBar'
import styles from '../styles/Home.module.css'
import Footer from '../components/footer'
import Blogs from '../sections/blog/blogs'
import { Hero } from '../sections/diensten'
import React from 'react'
import { client } from '../utility/useContentful'
import { HelpCompanyFurther } from '../sections/home'

export async function getStaticProps() {
  const blogs = await client.getEntries({
    content_type: "blogs",
  });
  const reviews = await client.getEntries({
    content_type: "reviews",
  });

  return {
    props: {
      blogs: blogs.items,
      reviews: reviews.items,
    },
  };
}

const Blog: NextPage = ({blogs, reviews}:any) => {

  const heroContent = {
    title: "Graag delen we onze geschreven blogs met jou! Neem een kijkje hieronder om te ontdekken of wij misschien ook voor jou iets kunnen betekenen.",
  };    
 
    return (
      <div className={styles.container}>
      <Head>
        <title>Blog | Vedr - Internetbureau in Zeeland</title>
        <meta name="description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
        <meta property="og:locale" content="nl_NL"/>
        <meta property="og:type" content="website"/>
        <meta property="og:title" content="Blog | Vedr - Internetbureau in Zeeland"/>
        <meta property="og:description" content="Wil jij graag een nieuwe website met alles er op en eraan? Dan ben je op het juiste (web)adres!"/>
        <meta property="og:url" content="https://vedr.nl/blog"/>
        <meta property="og:site_name" content="Vedr"/>
        <link rel="canonical" href="https://vedr.nl/blog"></link>
        <link rel="icon" href="/icon-rond.svg" />
        </Head>
      <ResponsiveAppBar/>
  
        <main className={styles.main}>
        
        <Hero content={heroContent}/>
        <Blogs blogs={blogs} />
        <HelpCompanyFurther content={reviews}/>
  
  
        </main>

        <footer>
        <Footer/>
      </footer>
  
      </div>
    )
  }
  
  export default Blog