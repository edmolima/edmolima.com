'use client'

export default function Error({ reset }) {
  return (
    <>
      <h1>Something isn’t right</h1>
      <p className="lead">This page failed to load.</p>
      <button className="plain" type="button" onClick={reset}>
        Try again
      </button>
    </>
  )
}
