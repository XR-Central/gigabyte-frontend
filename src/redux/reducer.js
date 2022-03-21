import { combineReducers } from "redux";

const videoInitialState = {
  localAgoraData: {},
  remoteUsers: {},
};
const userInitialState = {
  userData: {},
};
const MessageInitialState = {
  Messages: {},
};

const userReducer = (state = userInitialState, action) => {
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

const videoReducer = (state = videoInitialState, action) => {
  switch (action.type) {
    case "UPDATE_LOCAL_AGORA_DATA": {
      const temp = {
        ...state,
        localAgoraData: {
          ...state["localAgoraData"],
          ...action.data,
        },
      };
      return temp;
    }
    case "REMOTE_USER": {
      const remoteUsers = { ...state["remoteUsers"] };
      remoteUsers[action.data.userID] = {
        ...remoteUsers[action.data.userID],
        ...action.data,
      };
      const temp = {
        ...state,
        remoteUsers: remoteUsers,
      };
      return temp;
    }
    case "REMOTE_USER_LEFT": {
      const remoteUsers = { ...state["remoteUsers"] };
      delete remoteUsers[action.data.id];
      const temp = {
        ...state,
        remoteUsers: remoteUsers,
      };
      return temp;
    }
    default: {
      return null;
    }
  }
};

const messageReducer = (state = MessageInitialState, action) => {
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
        return chatUsers;
      }
    }
    default: {
      return state;
    }
  }
};

export const combinedReducer = combineReducers({
  UserReducer: userReducer,
  VideoReducer: videoReducer,
  MessageReducer: messageReducer,
});
