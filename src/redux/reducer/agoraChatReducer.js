const MessageInitialState = {
  Messages: {
    Users: {},
    message: {},
  },
};

export const messageReducer = (state = MessageInitialState, action) => {
  switch (action.type) {
    case "CHAT_USER_ADDED": {
      let temp = {
        ...state,
      };
      temp.Messages = {
        Users: {
          ...temp.Messages.Users,
          [action.data.id]: "",
        },
      };
      temp.Messages = {
        ...temp.Messages,
        message: {
          [action.data.id]: {
            id: action.data.id,
            isLocal: action.data.isLocal,
            message: "",
          },
        },
      };
      Object.assign(state.Messages, temp.Messages);
      return state;
    }
    case "MESSAGE_RECIEVED": {
      let temp = {
        ...state,
      };
      temp.Messages = {
        ...temp.Messages,
        message: {
          [action.data.id]: {
            id: action.data.id,
            isLocal: false,
            message: action.data.message,
          },
        },
      };
      Object.assign(state, temp);
      return state;
    }
    case "MESSAGE_SENT": {
      let temp = {
        ...state,
      };
      temp.Messages = {
        ...temp.Messages,
        message: {
          [action.data.id]: {
            id: action.data.id,
            isLocal: true,
            message: action.data.message,
          },
        },
      };
      return temp;
    }
    case "CHAT_USER_LEFT": {
      const chatUsers = state.Messages.Users;
      delete chatUsers[action.data.id];
      Object.assign(state.Messages.Users, chatUsers);
      return state;
    }
    default: {
      return state;
    }
  }
};
