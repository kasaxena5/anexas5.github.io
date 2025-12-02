var Awards = (p) => {
    let angle = 0;

    p.setup = () => {
      p.createCanvas(400, 400);
    };

    p.draw = () => {
      p.background(220);
      p.translate(p.width / 2, p.height / 2);
      p.rotate(angle);
      p.rect(-50, -50, 100, 100);
      angle += 0.01;
    };
};

export default Awards;
