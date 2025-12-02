import { Component, createRef } from 'react';
import { Text } from '@fluentui/react/lib/Text';
import { Persona, PersonaSize } from '@fluentui/react/lib/Persona';
import { connect } from 'react-redux';
import { HoverTextWithToolTip } from '../../Common/HoverText';
import Skills from "../../Sketches/Skills";
import Awards from '../../Sketches/Awards';
import { createP5Instance, destroyP5Instances } from './About.redux';
import './About.css'

class About extends Component {
  constructor(props) {
    super(props);

    this.sketches = {
      skills: Skills,
      awards: Awards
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
      <div className="Page">

        <Persona
          imageUrl=""
          imageInitials="KS"
          text="Kartikeya Saxena"
          secondaryText="Software Engineer II"
          tertiaryText="https://www.linkedin.com/in/anexas5"
          optionalText="kartikeya.0005@gmail.com"
          size={PersonaSize.size120}
          imageAlt="Kartikeya Saxena, no presence detected"
          className="Persona"
        />

        <Text>
          I'm a Software Engineer passionate about building scalable systems, automation, and clean architecture.
          My experience spans Microsoft, where I've worked on FrontEnd and BackEnd services, Monitoring Pipelines, Automation Scripts and Performance Optimization.
          I bring hands-on expertise in AI integration, having implemented Copilot in <HoverTextWithToolTip content="EAC" fontSize={14} tooltipContent="The Exchange Admin Center (EAC) is a web-based management console for configuring and monitoring Microsoft Exchange services. It allows IT administrators to manage Exchange Online mailboxes, transport rules, message tracing, and security policies." /> during the early adoption phase—long before Copilots became mainstream.
          This gave me core experience in bridging natural language with computer instructions, deepening my understanding of program synthesis and practical applications of AI in real-world systems.
          I'm constantly exploring ways to improve efficiency through automation and I'm now diving deeper into AI Integrations, focusing on applying existing models to real-world problems. I also have a growing interest in Game Development, both from a design and technical perspective, where I enjoy experimenting with mechanics, storytelling, and player experience.
          Beyond coding, I'm fascinated by the intersection of technology and human psychology, and I'm working on developing skills in system design, architecture, and technical writing.
        </Text>



        <div className='Sketches'>
          {Object.keys(this.sketches).map((id) => (
            <div key={id} className={`${id} Sketch`} ref={this.canvasRefs[id]}></div>
          ))}
        </div>
      </div>

    );
  }
}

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
