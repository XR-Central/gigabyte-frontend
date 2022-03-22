import { applyMiddleware, createStore } from "redux";
import logger from "redux-logger";
import thunk from "redux-thunk";
import { combinedReducer } from "./reducer";

const middleware = [thunk];
middleware.push(logger);
export const store = createStore(
  combinedReducer,
  applyMiddleware(...middleware)
);
