import { Trash } from 'lucide-react';

import {
  defaultErrors,
  defaultValues,
  type TErrors,
  type TValues,
} from '@/entities/call-back';

import { Button } from '@/shared/ui';

interface IProps {
  setValues: React.Dispatch<React.SetStateAction<TValues>>;
  setErrors: React.Dispatch<React.SetStateAction<TErrors>>;
  isDisabled?: boolean;
}

/** Кнопка очистки формы Перезвонить мне */
export const ResetFormBtn = ({ setValues, setErrors, isDisabled }: IProps) => {
  const onResetValue = () => {
    setErrors(defaultErrors);
    setValues(defaultValues);
  };

  return (
    <Button
      variant="outline"
      type="button"
      onClick={onResetValue}
      disabled={isDisabled}
    >
      <Trash />
      Очистить
    </Button>
  );
};
