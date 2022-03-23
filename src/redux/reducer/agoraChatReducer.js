const MessageInitialState = {
  Messages: {},
};

export const messageReducer = (state = MessageInitialState, action) => {
  switch (action.type) {
    case "CHAT_USER_ADDED": {
      let temp = {
        ...state,
      };
      temp = {
        ...temp,
        Messages: {
          [action.data.id]: {
            id: action.data.id,
            isLocal: false,
            message: "",
          },
        },
      };
      return temp;
    }
    case "MESSAGE_RECIEVED": {
      let temp = {
        ...state,
      };
      temp = {
        ...temp,
        Messages: {
          [action.data.id]: {
            id: action.data.id,
            isLocal: false,
            message: action.data.message,
          },
        },
      };
      return temp;
    }
    case "MESSAGE_SENT": {
      let temp = {
        ...state,
      };
      temp = {
        ...temp,
        Messages: {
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
      const chatUsers = state["Messages"];
      if (chatUsers[action.data.id]) {
        delete chatUsers[action.data.id];

        return {
          ...state,
          Messages: { ...chatUsers },
        };
      }
    }
    default: {
      return state;
    }
  }
};
