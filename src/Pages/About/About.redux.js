import p5 from "p5";

const initialState = {
  p5Instances: {
  }
};

export const createP5Instance = (id, sketchFn, canvasRef) => {
  return {
    type: 'CREATE_P5_INSTANCE',
    payload: {
      id: id,
      sketchFn: sketchFn,
      canvasRef: canvasRef
    },
  }
}

export const destroyP5Instances = () => {
  return {
    type: 'DESTROY_P5_INSTANCES'
  }
}

function aboutReducer(state = initialState, action) {
  switch (action.type) {
    case 'CREATE_P5_INSTANCE':
      var p5Instance = new p5(action.payload.sketchFn, action.payload.canvasRef.current);
      return {
        ...state,
        p5Instances: {
          ...state.p5Instances,  
          [action.payload.id]: p5Instance
        }
      };
    case 'DESTROY_P5_INSTANCES':
      Object.entries(state.p5Instances).forEach(([id, p5Instance]) => {
        p5Instance.remove();
      });
      return {
        ...state,
        p5Instances: {
        }
      };
    default:
      return state;
  }
}

export default aboutReducer;