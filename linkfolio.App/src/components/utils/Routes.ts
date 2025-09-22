import axiosUtils from "./AxiosUtils";

export const login = async (email: string, password: string) => {
  return await axiosUtils.post(`/User/login?email=${email}&password=${password}`);
};



