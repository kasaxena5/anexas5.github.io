var Awards = (p) => {
  let W = 400
  let H = 400
  let skills = [
    {
      language: 'JEE Advanced'
    },
    {
      language: 'JEE Main'
    },
    {
      language: 'Codeforces'
    },
    {
      language: 'LeetCode'
    },
    {
      language: 'GitHub'
    },
    {
      language: 'AdventOfCode'
    }
  ]

  let InitializeSkills = () => {
    skills.forEach(skill => {
      skill.vx = p.random(1, -1)
      skill.vy = p.random(1, -1)
      skill.x = p.random(0, W)
      skill.y = p.random(0, H)
    })
  }

  p.setup = () => {
    p.createCanvas(W, H);
    InitializeSkills();

  };

  p.draw = () => {
    p.background(220);
    skills.forEach(skill => {
      p.text(skill.language, skill.x, skill.y)
    })
  };
};

export default Awards;
