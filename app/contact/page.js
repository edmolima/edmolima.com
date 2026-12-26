import ContactForm from '../../components/ContactForm'
import { pageMetadata } from '../../lib/site'

const description =
  'Tell me what you’re working on. I can’t promise a quick reply, but I do my best to answer.'

export const metadata = pageMetadata({
  title: 'Contact',
  description,
  path: '/contact',
  image: '/static/images/reminder-bw.jpg',
})

export default function Contact() {
  return (
    <>
      <h1>Contact</h1>
      <p className="lead">{description}</p>
      <ContactForm />
    </>
  )
}
