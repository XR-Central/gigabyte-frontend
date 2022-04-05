const userInitialState = {
  userData: {},
};

export const userReducer = (state = userInitialState, action) => {
  switch (action.type) {
    case "ADD_USER_INFO": {
      return {
        ...state,
        userData: action.data,
      };
    }
    default: {
      return state;
    }
  }
};
