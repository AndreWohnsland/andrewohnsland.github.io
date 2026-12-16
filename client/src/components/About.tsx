import React, { useEffect, FunctionComponent } from 'react'
import CaptionBanner from './CaptionBanner'

const About: FunctionComponent = () => {
  useEffect(() => {
    document.title = `About | ${import.meta.env.VITE_APP_SHOWN_NAME}`
  }, [])
  return (
    <>
      <CaptionBanner text="Made with React" />
      <main className="content-container h-100">
        <div className="main-text-page">
          <p>
            This page was created while practising and improving my react
            knowledge. It is also used to present some of my other coding
            projects and give me the possibility to write blog entries. Here is
            a list of the mandatory tools and frameworks used in combination
            with this side.
          </p>
          <div className="tool-lists">
            <section>
              <h2>For the Frontend</h2>
              <ul>
                <li>React</li>
                <li>React Router (Dom)</li>
                <li>React (Router) Bootstrap</li>
                <li>React Query</li>
                <li>React Markdown</li>
                <li>React Syntax Highlighter</li>
                <li>Axios</li>
              </ul>
            </section>
            <section>
              <h2>For the Backend</h2>
              <ul>
                <li>Express</li>
                <li>MongoDB / Mongoose</li>
                <li>CORS</li>
                <li>Jsonwebtoken</li>
                <li>Cookie Parser</li>
                <li>Bcrypt</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
    </>
  )
}

export default About
