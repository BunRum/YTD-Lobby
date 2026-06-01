export enum StateRequest {
	Open,
	Close,
	InstantClose,
}

export type UIMenuProps = {
	// isOpen: boolean;
	stateRequest: StateRequest;
	Close: () => void;
};
