export default function ProjectTitle({ title, url }) {
  return url ? <a href={url}>{title}</a> : <span>{title}</span>
}
