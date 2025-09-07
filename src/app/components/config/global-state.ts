// global-state.ts - Simple global state management
export class GlobalState {
    private static instance: GlobalState;
    private _studentId: string = '';

    private constructor() { }

    static getInstance(): GlobalState {
        if (!GlobalState.instance) {
            GlobalState.instance = new GlobalState();
        }
        return GlobalState.instance;
    }

    get studentId(): string {
        return this._studentId;
    }

    set studentId(value: string) {
        this._studentId = value;
    }

    clearStudentId(): void {
        this._studentId = '';
    }
}

// Alternative: Even simpler approach using window object
declare global {
    interface Window {
        appGlobalState: {
            studentId: string;
        };
    }
}

// Initialize global state
if (typeof window !== 'undefined') {
    window.appGlobalState = window.appGlobalState || {
        studentId: ''
    };
}