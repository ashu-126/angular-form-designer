export type ControlType = 'textbox' | 'textarea' | 'number' | 'email' | 'password' | 'checkbox' | 'radio' | 'select' | 'date' | 'file' | 'button' | 'label';

export interface DesignerControl {
  id: string;
  type: string;
  label: string;
  value?: any;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  options?: string[];
  styles?: {
    width?: string;
    fontSize?: string;
    color?: string;
    backgroundColor?: string;
    padding?: string;
    margin?: string;
    borderRadius?: string;
  };
  validation?: {
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
    pattern?: string;
  };
}