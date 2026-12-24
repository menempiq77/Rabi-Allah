import { Helmet } from 'react-helmet-async'

export default function JsonLd({ data }) {
  return (
    <Helmet script={[{
      type: 'application/ld+json',
      innerHTML: JSON.stringify(data).replaceAll('<', '\\u003c'),
    }]} />
  )
}
