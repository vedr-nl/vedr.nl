/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  env: {
    NEXT_CONTENTFUL_SPACE_ID: process.env.NEXT_CONTENTFUL_SPACE_ID,
    NEXT_CONTENTFUL_ACCESS_TOKEN: process.env.NEXT_CONTENTFUL_ACCESS_TOKEN,
    NEXT_UNICONS_TOKEN: process.env.NEXT_UNICONS_TOKEN,
    EMAIL: process.env.EMAIL,
    PASSWORD: process.env.PASSWORD,
    GOOGLE_TAG_TOKEN: process.env.GOOGLE_TAG_TOKEN,
  },

}


