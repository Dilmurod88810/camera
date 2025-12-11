export interface VirtualCamState {
  isActive: boolean;
  selectedImage: string | null; // Base64 string of the image
}

export interface AppContextType {
  state: VirtualCamState;
  setImage: (image: string | null) => void;
  toggleActive: (isActive: boolean) => void;
}
