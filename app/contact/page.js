import ContactForm from '../../components/ContactForm'
import { pageMetadata } from '../../lib/site'

const description =
  'I love chatting with software engineers, tech founders, students, and creators. I can’t promise a reply right away, but I’ll do my best to respond in a timely manner.'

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
