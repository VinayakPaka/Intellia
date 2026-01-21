// Navigation types
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

// Auth Stack
export type AuthStackParamList = {
    Login: undefined;
    Signup: undefined;
};

// Main Tab Navigator
export type MainTabParamList = {
    AIAssist: undefined;
    Tasks: undefined;
    Calendar: undefined;
    Reminders: undefined;
    Vault: undefined;
    Profile: undefined;
};

// Task Stack
export type TaskStackParamList = {
    TaskList: undefined;
    TaskDetail: { taskId?: string };
};

// Calendar Stack
export type CalendarStackParamList = {
    CalendarView: undefined;
    EventDetail: { eventId?: string };
};

// Vault Stack
export type VaultStackParamList = {
    VaultList: undefined;
    PasswordDetail: { passwordId?: string };
};

// Root Navigator
export type RootStackParamList = {
    Auth: NavigatorScreenParams<AuthStackParamList>;
    Main: NavigatorScreenParams<MainTabParamList>;
};

// Screen Props Types
export type RootStackScreenProps<T extends keyof RootStackParamList> =
    NativeStackScreenProps<RootStackParamList, T>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
    CompositeScreenProps<
        NativeStackScreenProps<AuthStackParamList, T>,
        RootStackScreenProps<keyof RootStackParamList>
    >;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
    CompositeScreenProps<
        BottomTabScreenProps<MainTabParamList, T>,
        RootStackScreenProps<keyof RootStackParamList>
    >;

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}
