import { LeftSide } from './components/leftSide/LeftSide';
import { RightSide } from './components/rightSide/RightSide';
import styles from './LoanApplication.module.scss';
import { FormRequest } from './components/formRequest/FormRequest';
import {
  useLoanApplicationMutation,
  getLoanApplicationErrorMessage,
} from './api/useLoanApplications';
import { ResultModal } from './components/resultModal/ResultModal';
import { useState, useEffect, type FC } from 'react';
import type { FormErrors, FormState, ModalKind } from './types';
import { MultiContainer, HeroBlock, Modal } from '@/ui';
import { normalizePhone, isValidPhone } from '@/utils/helpers/normalizePhone';
import { normalizeName } from '@/utils/helpers/normalizeName';

const heroArr = {
  title: 'Заявка на кредит',
  subtitle: 'Заполните форму для подачи заявки на получения кредита',
};

const initialForm: FormState = {
  lastName: '',
  firstName: '',
  middleName: '',
  creditSum: '',
  phone: '',
  creditGoal: '',
  branchId: '',
  agree: false,
  notRobot: false,
};

export const LoanApplication: FC = () => {
  const { mutateAsync, isPending, isSuccess, error, reset } =
    useLoanApplicationMutation();

  const [form, setForm] = useState<FormState>(initialForm);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [checkboxError, setCheckboxError] = useState(false);
  const [modalKind, setModalKind] = useState<ModalKind>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    const phone = normalizePhone(form.phone);

    if (!form.lastName.trim()) newErrors.lastName = 'Введите фамилию';
    if (!form.firstName.trim()) newErrors.firstName = 'Введите имя';
    if (!form.middleName.trim()) newErrors.middleName = 'Введите отчество';
    if (!form.creditSum.trim()) newErrors.creditSum = 'Укажите сумму кредита';
    if (!isValidPhone(phone))
      newErrors.phone = 'Неверный формат номера. Пример: +996555000555';
    if (!form.creditGoal.trim()) newErrors.creditGoal = 'Выберите цель кредита';
    if (!form.branchId.trim()) newErrors.branchId = 'Выберите филиал';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCaptchaChange = (token: string | null) => {
    setRecaptchaToken(token);
    setForm((prev) => ({
      ...prev,
      notRobot: Boolean(token),
    }));
  };

  const handleSubmit = async () => {
    const isFormValid = validateForm();
    const isCheckboxValid = form.agree && form.notRobot;

    setCheckboxError(!isCheckboxValid);
    if (!isFormValid || !isCheckboxValid) return;
    if (!recaptchaToken) {
      setCheckboxError(true);
      return;
    }

    const branchId = Number(form.branchId);

    if (!Number.isFinite(branchId)) {
      setErrors((p) => ({ ...p, branchId: 'Выберите филиал' }));
      return;
    }

    const payload = {
      first_name: normalizeName(form.firstName),
      last_name: normalizeName(form.lastName),
      middle_name: normalizeName(form.middleName),
      loan_type: form.creditGoal,
      branch: branchId,
      loan_amount: Number(form.creditSum),
      phone_number: normalizePhone(form.phone),
      // recaptcha_token: recaptchaToken,
    };

    await mutateAsync(payload);
  };

  useEffect(() => {
    if (form.agree && form.notRobot) {
      setCheckboxError(false);
    }
  }, [form.agree, form.notRobot]);

  useEffect(() => {
    if (isSuccess) {
      setModalKind('success');
      setRecaptchaToken(null);
      setForm(initialForm);
      setErrors({});
      setCheckboxError(false);
    } else if (error) {
      setModalKind('error');
    }
  }, [isSuccess, error]);

  const closeModal = () => {
    setModalKind(null);
    reset();
  };
  const errorText = error ? getLoanApplicationErrorMessage(error) : null;

  return (
    <>
      <HeroBlock item={heroArr} />
      <MultiContainer className={styles.pageWrapper}>
        <div className={styles.inputs}>
          <LeftSide
            form={form}
            setForm={setForm}
            errors={errors}
            setErrors={setErrors}
          />
          <RightSide
            form={form}
            setForm={setForm}
            errors={errors}
            setErrors={setErrors}
          />
        </div>

        <hr className={styles.hr} />

        <FormRequest
          agree={form.agree}
          notRobot={form.notRobot}
          onToggleAgree={() => setForm((p) => ({ ...p, agree: !p.agree }))}
          onCaptchaChange={handleCaptchaChange}
          loading={isPending}
          isDisabled={isPending}
          onSubmit={handleSubmit}
          checkboxError={checkboxError}
        />
      </MultiContainer>
      <Modal isOpen={modalKind !== null} onClose={closeModal}>
        {modalKind === 'success' && (
          <ResultModal
            type='success'
            title='Ваша заявка успешно отправлена'
            subtitle='Мы свяжемся с вами в ближайшее время.'
            onClose={closeModal}
          />
        )}
        {modalKind === 'error' && (
          <ResultModal
            type='error'
            title='Произошла ошибка при отправке'
            subtitle={errorText ?? 'Попробуйте еще раз'}
            onClose={closeModal}
          />
        )}
      </Modal>
    </>
  );
};
