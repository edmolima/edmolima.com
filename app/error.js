'use client'

export default function Error({ reset }) {
  return (
    <>
      <h1>This page didn’t load</h1>
      <p className="lead">The problem is on my side. Trying again may fix it.</p>
      <button className="plain" type="button" onClick={reset}>
        Try again
      </button>
    </>
  )
}
