import React from 'react'
import { BrowserRouter, Switch, Route } from 'react-router-dom'
import { ParallaxProvider } from 'react-scroll-parallax'

import Banner from './components/Banner'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projcts'
import Contact from './components/Contact'
import SideMenu from './components/SideMenu'
import CV from './components/CV'

class HomePage extends React.Component {
  state = {
    side: false
  }

  section = s => {
    this[s].scrollIntoView({ behavior: 'smooth' })
  }

  render() {
    return (
      <>
        <SideMenu section={this.section} />

        <ParallaxProvider>
          <Banner section={this.section} />
        </ParallaxProvider>

        <div ref={l => this.about = l}>
          <About />
        </div>

        <div ref={l => this.skills = l}>
          <Skills />
        </div>

        <div ref={l => this.projects = l}>
          <Projects />
        </div>

        <div ref={l => this.contact = l}>
          <Contact />
        </div>

        <div className="footer">
          <p>Thanks for stopping by</p>
          <p>KIMBERLEY THAM PORTFOLIO 2021</p>
        </div>
      </>
    )
  }
}

class App extends React.Component {
  render() {
    return (
      <BrowserRouter>
        <Switch>
          <Route exact path="/" component={HomePage} />
          <Route path="/CV" component={CV} />
        </Switch>
      </BrowserRouter>
    )
  }
}

export default App