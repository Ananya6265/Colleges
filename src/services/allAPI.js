import commonAPI from "./commonAPI";
import SERVER_URL from "./serverUrl";

export const registerAPI = async (reqBody) => {
  return await commonAPI("POST", `${SERVER_URL}/register`, reqBody);
};

export const loginAPI = async (reqBody) => {
  return await commonAPI("POST", `${SERVER_URL}/login`, reqBody);
};

export const addCourseAPI = async (reqBody, token) => {
  return await commonAPI("POST", `${SERVER_URL}/courses`, reqBody, token);
};

export const getCoursesAPI = async (token) => {
  return await commonAPI("GET", `${SERVER_URL}/courses`, null, token);
};
