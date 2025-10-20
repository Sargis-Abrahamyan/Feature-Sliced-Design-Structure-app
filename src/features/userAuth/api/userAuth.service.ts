import { httpClient } from "@/shared/api/http-client";
import { LogoutResponse, SignInRequest, SignInResponse, SignUpRequest, SignUpResponse } from "../types/userAuth.types";

const post = async <T, U = unknown>(url: string, body?: U): Promise<T | null> => {
    try {
        return await httpClient.post<T>(url, { body });
    } catch (error) {
        console.error(`${url} error:`, error);
        return null;
    }
};

const fetchLogout = async (): Promise<LogoutResponse | null> => {
    try {
        return await httpClient.post<LogoutResponse>("logout");
    } catch (error) {
        console.error(error);
        return null;
    }
};

export const authService = {
    signIn: (data: SignInRequest) => post<SignInResponse, SignInRequest>("signIn", data),
    signup: (data: SignUpRequest) => post<SignUpResponse, SignUpRequest>("signup", data),
    logout: fetchLogout,
};
