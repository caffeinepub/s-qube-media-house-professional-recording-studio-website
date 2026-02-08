import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface RSVP {
    name: string;
    inviteCode: string;
    timestamp: Time;
    attending: boolean;
}
export interface InviteCode {
    created: Time;
    code: string;
    used: boolean;
}
export interface ChatbotInput {
    name: string;
    conversationSummary: string;
    email: string;
}
export type Time = bigint;
export interface Submission {
    source: Source;
    name: string;
    conversationSummary?: string;
    email: string;
    message?: string;
    timestamp: bigint;
    phone: string;
}
export interface ContactFormInput {
    name: string;
    email: string;
    message?: string;
    phone: string;
}
export interface UserProfile {
    name: string;
}
export enum Source {
    form = "form",
    chatbot = "chatbot"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    generateInviteCode(): Promise<string>;
    getAllRSVPs(): Promise<Array<RSVP>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getContactFormSubmissions(inviteCode: string): Promise<Array<Submission>>;
    getContactFormSubmissionsForHiddenView(): Promise<Array<Submission>>;
    getContactFormSubmissionsPage(pageNum: bigint, inviteCode: string): Promise<Array<Submission>>;
    getContactFormSubmissionsPageSize(inviteCode: string): Promise<{
        pageSize: bigint;
        lastPage: bigint;
    } | null>;
    getInviteCodes(): Promise<Array<InviteCode>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitChatbotEntry(input: ChatbotInput): Promise<void>;
    submitContactForm(input: ContactFormInput): Promise<void>;
    submitRSVP(name: string, attending: boolean, inviteCode: string): Promise<void>;
}
