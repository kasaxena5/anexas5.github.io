import './App.css';
import Home from './Pages/Home/Home';
import PortfolioNav from './Common/PortfolioNav';
import { Component } from 'react';
import { Switch, Route } from 'react-router-dom';
import About from './Pages/About/About';
import Projects from './Pages/Projects/Projects';
import Experience from './Pages/Experience/Experience';
import { TopBar } from './Common/TopBar';

class App extends Component {
  render() {
    return (
      <div>
        <TopBar title={"Kasaxena5"} />
        <div className='App'>
          <PortfolioNav />
          <div>
            <Switch>
              <Route exact path="/" render={(props) => <Home key={window.location.pathname} {...props} />}/>
              <Route path="/about" render={(props) => <About key={window.location.pathname} {...props} />} />
              <Route path="/projects" render={(props) => <Projects key={window.location.pathname} {...props} />} />
              <Route path="/experience" render={(props) => <Experience key={window.location.pathname} {...props} />} />
            </Switch>
          </div>
        </div>
      </div>
    );
  }
}

export default App;
