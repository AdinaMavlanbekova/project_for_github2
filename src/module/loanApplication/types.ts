export type FormState = {
  lastName: string;
  firstName: string;
  middleName: string;
  creditSum: string;
  phone: string;
  creditGoal: string;
  branchId: string;
  agree: boolean;
  notRobot: boolean;
};

export type FormErrors = {
  lastName?: string;
  firstName?: string;
  middleName?: string;
  creditSum?: string;
  phone?: string;
  creditGoal?: string;
  branchId?: string;
};

export type FormSideProps = {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  errors: FormErrors;
  setErrors: React.Dispatch<React.SetStateAction<FormErrors>>;
};

export type FormRequestProps = {
  agree: boolean;
  notRobot: boolean;
  onToggleAgree: () => void;
  onCaptchaChange: (token: string | null) => void;
  isDisabled: boolean;
  loading?: boolean;
  onSubmit: () => void;
  checkboxError: boolean;
};

export type LoanApplicationPayload = {
  first_name: string;
  last_name: string;
  middle_name: string;
  loan_type: string;
  branch: number;
  loan_amount: number;
  phone_number: string;
  comments?: string;
};

export type CreditGoalItem = {
  value: string;
  label: string;
};

export type OfficeItem = {
  id?: string;
  city: string;
  address: string;
};

export type ModalProps = {
  type: 'success' | 'error';
  title: string;
  subtitle: string;
  onClose: () => void;
};
export type ModalKind = 'success' | 'error' | null;

export interface CaptchaBlockProps {
  verified: boolean;
  checkboxError: boolean;
  onCaptchaChange: (token: string | null) => void;
}
