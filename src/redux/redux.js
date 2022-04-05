import { applyMiddleware, createStore } from "redux";
import logger from "redux-logger";
import thunk from "redux-thunk";
import { combineReducers } from "redux";
import { messageReducer } from "./reducer/agoraChatReducer";
import { videoReducer } from "./reducer/agoraVideoReducer";
import { userReducer } from "./reducer/userDataReducer";
import { avatarReducer } from "./reducer/avatarReducer";

const middleware = [thunk];
middleware.push(logger);

const combinedReducer = combineReducers({
  UserReducer: userReducer,
  VideoReducer: videoReducer,
  MessageReducer: messageReducer,
  AvatarReducer: avatarReducer,
});
export const store = createStore(
  combinedReducer,
  applyMiddleware(...middleware)
);
