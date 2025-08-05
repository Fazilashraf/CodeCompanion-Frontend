import { commonAPI } from '../services/commonAPI'
import { serverUrl } from '../services/serverUrl'

export const registerAPI = async (reqBody) => {
  return await commonAPI('post', `${serverUrl}/api/register`, reqBody, "")
}

export const loginAPI = async (reqBody) => {
  return await commonAPI('post', `${serverUrl}/api/login`, reqBody, "")
}

export const addProjectAPI = async (reqBody, reqHeader) => {
  return await commonAPI('post', `${serverUrl}/api/addProject`, reqBody, reqHeader)
}

export const getHomeProjectAPI = async () => {
  return await commonAPI('get', `${serverUrl}/api/getHomeProjects`, "", "")
}

export const allUserProjectAPI = async (searchKey, category, difficulty, reqHeader) => {
  let url = `${serverUrl}/api/getAllUserProjects?search=${searchKey}`;

  if (category) url += `&category=${category}`;
  if (difficulty) url += `&difficulty=${difficulty}`;

  return await commonAPI('get', url, "", reqHeader);
};


export const getuserProjectAPI = async (reqHeader) => {
  return await commonAPI('get', `${serverUrl}/api/getUserProjects`, "", reqHeader)
}

export const editProjectAPI = async (projectId, reqBody, reqHeader) => {
  return await commonAPI('put', `${serverUrl}/api/editProject/${projectId}`, reqBody, reqHeader)
}

export const deleteProjectAPI = async (projectId, reqHeader) => {
  return await commonAPI('delete', `${serverUrl}/api/deleteProject/${projectId}`, "", reqHeader)
}

export const updateUserAPI = async (data, reqHeader) => {
  return await commonAPI('put', `${serverUrl}/api/updateUser`, data, reqHeader);
};

export const getUserDetailsAPI = async (reqHeader) => {
  return await commonAPI('get', `${serverUrl}/api/userDetails`, "", reqHeader);
};
