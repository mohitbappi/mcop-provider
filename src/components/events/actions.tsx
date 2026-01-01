// actions/uiActions.ts

// Action types
export const SHOW_LOADER = 'SHOW_LOADER';
export const HIDE_LOADER = 'HIDE_LOADER';
export const SHOW_TOAST = 'SHOW_TOAST';
export const HIDE_TOAST = 'HIDE_TOAST';

// Action interfaces
interface ShowLoaderAction {
  type: typeof SHOW_LOADER;
}

interface HideLoaderAction {
  type: typeof HIDE_LOADER;
}

interface ShowToastAction {
  type: typeof SHOW_TOAST;
  payload: {
    message: string;
    type: 'success' | 'error';
  };
}

interface HideToastAction {
  type: typeof HIDE_TOAST;
}

// Union of action types
export type UIActions =
  | ShowLoaderAction
  | HideLoaderAction
  | ShowToastAction
  | HideToastAction;

// Action creators
export const showLoader = (): ShowLoaderAction => ({
  type: SHOW_LOADER,
});

export const hideLoader = (): HideLoaderAction => ({
  type: HIDE_LOADER,
});

export const showToast = (
  message: string,
  type: 'success' | 'error',
): ShowToastAction => ({
  type: SHOW_TOAST,
  payload: { message, type },
});

export const hideToast = (): HideToastAction => ({
  type: HIDE_TOAST,
});

interface ToastState {
  message: string;
  type: 'success' | 'error';
  visible: boolean;
}

interface UIState {
  loading: boolean;
  toast: ToastState;
}

const initialState: UIState = {
  loading: false,
  toast: {
    message: '',
    type: 'success',
    visible: false,
  },
};

export const globalEventReducer = (
  state: UIState = initialState,
  action: UIActions,
): UIState => {
  switch (action.type) {
    case SHOW_LOADER:
      return {
        ...state,
        loading: true,
      };
    case HIDE_LOADER:
      return {
        ...state,
        loading: false,
      };
    case SHOW_TOAST:
      return {
        ...state,
        toast: {
          message: action.payload.message,
          type: action.payload.type,
          visible: true,
        },
      };
    case HIDE_TOAST:
      return {
        ...state,
        toast: {
          ...state.toast,
          visible: false,
        },
      };
    default:
      return state;
  }
};
