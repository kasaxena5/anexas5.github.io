import { Component, createRef } from 'react';
import { TooltipHost } from '@fluentui/react/lib/Tooltip'
import { Text } from '@fluentui/react/lib/Text';
import { Persona, PersonaSize} from '@fluentui/react/lib/Persona';
import { connect } from 'react-redux';
import { createP5Instance, destroyP5Instances } from './About.redux';
import Skills from "../../Sketches/Skills";
import './About.css'

class About extends Component {
  constructor(props) {
    super(props);

    this.sketches = {
      skills: Skills,
      skit: Skills,
    }

    this.canvasRefs = {}
    Object.keys(this.sketches).forEach(id => {
      this.canvasRefs[id] = createRef()
    })
  }

  componentDidMount() {
    Object.entries(this.sketches).forEach(([id, sketchFn]) => {
      this.props.createP5Instance(id, sketchFn, this.canvasRefs[id]);
    });
  }

  componentWillUnmount() {
    this.props.destroyP5Instances();
  }

  render() {
    return (
      <div>
        <div className="Page">

          <Persona
            imageUrl=""
            imageInitials="KS"
            text="Kartikeya Saxena"
            secondaryText="Software Engineer II"
            tertiaryText="Microsoft Corporation"
            optionalText="kartikeya.0005@gmail.com"
            size={PersonaSize.size120}
            imageAlt="Kartikeya Saxena, no presence detected"
            className="Persona"
          />

          <Text>
            I'm a software engineer passionate about building scalable systems, automation, and clean architecture.
            <TooltipHost
              content="This is the tooltip content"
              id={'1'}
              styles={{
  root: { display: 'inline-block' },
}}
              >
              <Text style={{ fontSize: '14px', transition: 'font-size 0.3s ease' }}
                onMouseEnter={e => e.target.style.fontSize = '16px'}
                onMouseLeave={e => e.target.style.fontSize = '14px'}>
                Hover over me !
              </Text>

            </TooltipHost>
            My experience spans React.js, C#, ASP.NET, PowerShell, and Azure, where I've worked on frontend and backend services, monitoring pipelines, debugging, automation scripts and performance optimization.
            I bring hands-on expertise in AI integration, having implemented Copilot in Exchange Admin Center during the early adoption phase—long before copilots became mainstream.
            This gave me core experience in bridging natural language with computer instructions, deepening my understanding of program synthesis and practical applications of AI in real-world systems.
            I'm constantly exploring ways to improve efficiency through automation and I'm now diving deeper into AI integration, focusing on applying existing models to real-world problems. I also have a growing interest in game development, both from a design and technical perspective, where I enjoy experimenting with mechanics, storytelling, and player experience.
            Beyond coding, I'm fascinated by the intersection of technology and human psychology, and I'm working on developing skills in system design, architecture, and technical writing.
          </Text>


          <div className='Sketches'>
            {Object.keys(this.sketches).map((id) => (
              <div key={id} className={`${id} Sketch`} ref={this.canvasRefs[id]}></div>
            ))}
          </div>
        </div>
      </div>

    );
  }
}

// Get data from both reducers
const mapStateToProps = (state) => ({
});

const mapDispatchToProps = (dispatch) => ({
  createP5Instance: (id, sketchFn, canvasRef) => {
    dispatch(createP5Instance(id, sketchFn, canvasRef))
  },
  destroyP5Instances: () => {
    dispatch(destroyP5Instances())
  }
});

export default connect(mapStateToProps, mapDispatchToProps)(About);
