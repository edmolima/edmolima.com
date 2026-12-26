import categories from '../../data/uses'
import { pageMetadata } from '../../lib/site'

const description =
  'The software and hardware I use nowadays. This is a living document.'

export const metadata = pageMetadata({
  title: 'Uses',
  description,
  path: '/uses',
  image: '/static/images/uses-bw.jpg',
})

export default function Uses() {
  return (
    <>
      <h1>Uses</h1>
      <p className="lead">{description}</p>
      <div className="sections">
        {categories.map(category => (
          <section key={category.name}>
            <h2>{category.name}</h2>
            <ul className="list">
              {category.items.map(item => (
                <li className="row" key={item.title}>
                  <div>
                    <a href={item.url}>{item.title}</a>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
