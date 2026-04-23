import styles from './FormRequest.module.scss';
import { type FC } from 'react';
import type { FormRequestProps } from '../../types';
import { CustomButton, Typography } from '@/ui';
import { CaptchaBlock } from '../captchaBlock/CaptchaBlock';
import {
  agreementHint,
  agreementText,
  submitLoadingText,
  submitText,
} from '@/utils/constants/constants';

export const FormRequest: FC<FormRequestProps> = ({
  agree,
  notRobot,
  onToggleAgree,
  onCaptchaChange,
  isDisabled,
  onSubmit,
  loading,
  checkboxError,
}) => {
  const agreeClass = checkboxError && !agree ? styles.checkboxError : '';

  return (
    <section>
      <label className={`${styles.agreeWrapper} ${agreeClass}`}>
        <input type='checkbox' checked={agree} onChange={onToggleAgree} />
        <div className={styles.agreeText}>
          <Typography variant='subTitle' weight='600' color='black'>
            {' '}
            {agreementText}
          </Typography>
          <Typography variant='subTitle2' weight='400' color='greyTitle'>
            {' '}
            {agreementHint}
          </Typography>
        </div>
      </label>

      <div className={styles.wrapper}>
        <CaptchaBlock
          verified={notRobot}
          checkboxError={checkboxError}
          onCaptchaChange={onCaptchaChange}
        />

        <CustomButton
          variant='loanApp'
          onClick={agree ? onSubmit : undefined}
          disabled={isDisabled || loading}
        >
          <Typography variant='bodySmallText' weight='500' color='white'>
            {loading ? submitLoadingText : submitText}
          </Typography>
        </CustomButton>
      </div>
    </section>
  );
};
