import { Helmet } from 'react-helmet-async'

const SITE_NAME = '合同会社Code Studio'
const DEFAULT_DESCRIPTION = '岐阜を拠点にWeb制作・AI受託開発・DX支援を提供する合同会社Code Studio。地方中小企業・製造業のデジタル化を最新技術と適正価格でサポートします。'
const BASE_URL = 'https://codestudio.jp'
const DEFAULT_OGP = `${BASE_URL}/ogp.jpg`

export default function SEO({ title, description, path = '', ogImage = DEFAULT_OGP }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Web制作・AI受託開発・DX支援`
  const desc = description || DEFAULT_DESCRIPTION
  const url = `${BASE_URL}${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  )
}
