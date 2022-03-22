const videoInitialState = {
  localAgoraData: {},
  remoteUsers: {},
};

export const videoReducer = (state = videoInitialState, action) => {
  switch (action.type) {
    case "UPDATE_LOCAL_AGORA_DATA": {
      console.log(state);
      let temp = state;
      if (state) {
        temp = {
          localAgoraData: {
            ...temp["localAgoraData"],
            ...action.data,
          },
        };
      } else {
        temp = {
          localAgoraData: {
            ...action.data,
          },
        };
      }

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
